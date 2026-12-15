const bridge = window.songqueueBridge
const {call} = bridge
const alertError = e=>Quasar.Notify.create({type:'negative',message:e.message||'Operation failed'})
const notify = message=>Quasar.Notify.create({type:'positive',message})
const shared = {
  copyText:async text=>{await Quasar.copyToClipboard(text);notify('Copied')},
  open:url=>bridge.request({action:'navigation.open_new_tab',url}),
  formatBalance:sats=>sats+' sats'
}
const admin={
 render:adminView,
 data:()=>({
  JukeboxTable:{columns:['title','device','playlist','price'].map(name=>({
   name,align:'left',field:name,label:name[0].toUpperCase()+name.slice(1)
  })),pagination:{rowsPerPage:10}},
  JukeboxLinks:[],uncertain:[],step:1,isPwd:true,tokenFetched:true,filter:'',
  jukeboxDialog:{show:false,data:{}},qrCodeDialog:{show:false,data:null},
  locationcb:location.origin+'/api/v1/ext/songqueue/spotify/cb/',
  wallets:[],devices:[],playlists:[],authorizationTimer:null
 }),
 async mounted(){this.wallets=await call('/wallets');await this.reload()},
 beforeUnmount(){clearInterval(this.authorizationTimer)},
 methods:{
  ...shared,
  async reload(){
    this.JukeboxLinks=(await call('/boxes')).map(b=>({...b,sp_id:b.id,playlist:b.playlists.map(p=>p.name).join()}))
    this.uncertain=[]
    for(const box of this.JukeboxLinks){
      const orders=await call('/boxes/'+box.id+'/orders')
      this.uncertain.push(...orders.filter(o=>o.stage==='submitting'))
    }
  },
  ack(id){
    this.$q.dialog({title:'Was this request played?',message:'Only confirm if you observed this song on the device. Later songs will resume.',cancel:true})
    .onOk(async()=>{try{await call('/orders/'+id+'/confirm','POST',{verified_playback:true});await this.reload()}catch(e){alertError(e)}})
  },
  openNewDialog(){this.step=1;this.jukeboxDialog={show:true,data:{}}},
  closeFormDialog(){clearInterval(this.authorizationTimer);this.jukeboxDialog={show:false,data:{}}},
  openQrCodeDialog(id){this.qrCodeDialog={show:true,data:{id,url:location.origin}}},
  updateJukebox(id){
    const row=this.JukeboxLinks.find(b=>b.id===id)
    this.step=1
    this.jukeboxDialog={show:true,data:{...row,sp_device:row.device,sp_playlists:row.playlists.map(p=>p.id)}}
  },
  async nextStep(){
    const b=this.jukeboxDialog.data
    if(!b.title||!b.wallet||!Number.isSafeInteger(+b.price)||+b.price<1)throw Error('Choose a wallet, name and positive price in sats.')
    if(!b.sp_id){this.step=2;return}
    if(!b.authorized){this.step=3;return}
    try{await this.selectOptions()}catch{this.step=3}
  },
  deleteJukebox(id){
    this.$q.dialog({title:'Delete this jukebox?',cancel:true}).onOk(async()=>{
      try{await call('/boxes/'+id,'DELETE');await this.reload()}catch(e){alertError(e)}
    })
  },
  async submitSpotifyKeys(){
    if(!this.tokenFetched)return
    this.tokenFetched=false
    const b=this.jukeboxDialog.data
    try{
      const data=await call('/boxes','POST',{title:b.title,price:+b.price,wallet:b.wallet,client:b.sp_user,secret:b.sp_secret})
      b.sp_id=data.id;this.step=3
      await this.reload()
    }finally{b.sp_secret='';this.tokenFetched=true}
  },
  async selectOptions(){
    const b=this.jukeboxDialog.data
    const options=await call('/boxes/'+b.sp_id+'/options')
    const entry=v=>({label:v.name,value:v.id})
    this.devices=options.devices.map(entry);this.playlists=options.playlists.map(entry)
    b.sp_playlists??=[]
    this.step=4
  },
  async authAccess(){
    clearInterval(this.authorizationTimer)
    const b=this.jukeboxDialog.data
    const {url}=await call('/boxes/'+b.sp_id+'/authorize','POST',{origin:location.origin})
    await this.open(url)
    let attempts=0
    this.authorizationTimer=setInterval(async()=>{
      try{
        if(++attempts>200)throw Error('Authorization timed out.')
        if((await call('/boxes')).some(box=>box.id===b.sp_id&&box.authorized)){
          clearInterval(this.authorizationTimer);await this.selectOptions()
        }
      }catch(e){clearInterval(this.authorizationTimer);alertError(e)}
    },3000)
  },
  async createJukebox(){
    const b=this.jukeboxDialog.data
    await call('/boxes/'+b.sp_id,'PUT',{title:b.title,price:+b.price,device:b.sp_device,playlists:b.sp_playlists})
    this.closeFormDialog();await this.reload();notify('Jukebox saved')
  }
 }
}
const guest=box=>({
 render:publicView,
 data:()=>({
  connected:false,connecting:true,price:0,playlists:[],playlist:'',currentPlaylist:[],currentPlay:{},
  queue:[],loading:false,searchPlaylist:'',receive:{dialogues:{first:false,second:false},paymentReq:''},
  timer:null,paymentTimer:null,revision:0,issuing:false
 }),
 computed:{
  filteredPlaylist(){
   const q=this.searchPlaylist.trim().toLowerCase()
   return this.currentPlaylist.filter(s=>[s.name,s.artist,s.album].some(v=>v?.toLowerCase().includes(q)))
  }
 },
 async mounted(){
  try{
    const b=await call('/jb/'+box)
    this.connected=b.connected;this.price=b.price;this.playlists=b.playlists
    if(b.connected){
      this.playlist=b.playlists[0]?.id
      await Promise.all([this.selectPlaylist(),this.getQueue()])
      this.timer=setInterval(()=>this.getQueue().catch(alertError),30000)
    }
  }finally{this.connecting=false}
 },
 beforeUnmount(){clearInterval(this.timer);this.clearReceivePoll();this.revision++},
 methods:{
  ...shared,
  async getQueue(){
    const {playing,queue}=await call('/jb/queue/'+box)
    this.queue=queue
    this.currentPlay=playing?{...playing,cover:await this.cover(playing.image)}:{}
  },
  async cover(url){
    if(!url)return ''
    try{return (await call('/jb/cover/'+box+'/'+url.split('/').pop())).src}catch{return ''}
  },
  async selectPlaylist(){
    const rev=++this.revision
    this.loading=true;this.currentPlaylist=[]
    try{
      for(let page=0;page<500;page++){
        const data=await call('/jb/playlist/'+box+'/'+this.playlist+'?page='+page)
        if(this.revision!==rev)return
        this.currentPlaylist.push(...data.items.map(item=>({...item,page})))
        if(!data.more)break
      }
    }finally{if(this.revision===rev)this.loading=false}
  },
  async payForSong(item){
    this.receive={...item,image:await this.cover(item.image),dialogues:{first:true,second:false},paymentReq:''}
  },
  clearReceivePoll(){clearInterval(this.paymentTimer)},
  async getInvoice(id){
    if(this.issuing)return
    this.issuing=true
    try{
      const res=await call('/jb/invoice/'+box+'/'+id,'POST',{page:this.receive.page,playlist_id:this.playlist})
      this.receive.paymentReq=res.invoice
      this.receive.dialogues={first:false,second:true}
      this.clearReceivePoll()
      this.paymentTimer=setInterval(async()=>{
        try{
          const state=await call('/jb/status/'+res.id)
          if(state.paid||state.stage==='failed'){
            this.clearReceivePoll();this.receive.dialogues.second=false
            if(!state.paid)throw Error('Invoice failed')
            notify(state.stage==='submitted'?'Song requested':'Payment received. Playback pending.')
            await this.getQueue()
          }
        }catch(e){this.clearReceivePoll();alertError(e)}
      },2500)
    }finally{this.issuing=false}
  }
 }
})
async function start(){
 const context=await bridge.request({action:'context'})
 const app=Vue.createApp(context.public?guest(context.routeParams.box_id):admin)
 app.use(Quasar,{plugins:{Notify:Quasar.Notify,Dialog:Quasar.Dialog}})
 app.component('lnbits-qrcode',{props:['value'],render(){return Vue.h(QrcodeVue.default,{value:this.value,size:300,margin:4})}})
 app.config.errorHandler=alertError
 await bridge.followTheme()
 app.mount('#songqueue')
}
start().catch(e=>{document.querySelector('#songqueue').textContent=e.message})

const adminView = (()=>{
const { createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, toDisplayString: _toDisplayString, createBlock: _createBlock, createElementVNode: _createElementVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { key: 0 }
const _hoisted_4 = { key: 1 }
const _hoisted_5 = { key: 0 }
const _hoisted_6 = { key: 1 }
const _hoisted_7 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_8 = ["onClick"]
const _hoisted_9 = ["onClick"]
const _hoisted_10 = ["onClick"]
const _hoisted_11 = { class: "row" }
const _hoisted_12 = { class: "col-4" }
const _hoisted_13 = { class: "col-8" }
const _hoisted_14 = { class: "row q-mt-md" }
const _hoisted_15 = { class: "col-4" }
const _hoisted_16 = { class: "col-8" }
const _hoisted_17 = { class: "row q-mt-md" }
const _hoisted_18 = { class: "col-4" }
const _hoisted_19 = { class: "col-8" }
const _hoisted_20 = { class: "row q-mt-md" }
const _hoisted_21 = { class: "col-5" }
const _hoisted_22 = { class: "col-7" }
const _hoisted_23 = { class: "row q-mt-lg q-gutter-sm" }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_banner = _resolveComponent("q-banner")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_step = _resolveComponent("q-step")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_stepper = _resolveComponent("q-stepper")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_center = _resolveComponent("center")
  const _component_lnbits_qrcode = _resolveComponent("lnbits-qrcode")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                class: "q-ma-lg",
                onClick: $event => (_ctx.openNewDialog())
              }, {
                default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                  _createTextVNode("Add Spotify Jukebox", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"]),
              _createVNode(_component_q_table, {
                flat: "",
                dense: "",
                rows: _ctx.JukeboxLinks,
                "row-key": "id",
                columns: _ctx.JukeboxTable.columns,
                pagination: _ctx.JukeboxTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.JukeboxTable.pagination) = $event),
                filter: _ctx.filter
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props,
                          "auto-width": ""
                        }, {
                          default: _withCtx(() => [
                            (col.name == 'id')
                              ? (_openBlock(), _createElementBlock("div", _hoisted_3))
                              : (_openBlock(), _createElementBlock("div", _hoisted_4, _toDisplayString(col.label), 1 /* TEXT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */)),
                      _createVNode(_component_q_th, { "auto-width": "" })
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "launch",
                            color: (_ctx.$q.dark.isActive) ? 'grey-7' : 'grey-5',
                            onClick: $event => (_ctx.openQrCodeDialog(props.row.sp_id))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                                  _createTextVNode(" Jukebox QR ", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["color", "onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.updateJukebox(props.row.id)),
                            icon: "edit",
                            color: "light-blue"
                          }, null, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deleteJukebox(props.row.id)),
                            icon: "cancel",
                            color: "pink"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                                  _createTextVNode(" Delete Jukebox ", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props,
                          "auto-width": ""
                        }, {
                          default: _withCtx(() => [
                            (col.name == 'id')
                              ? (_openBlock(), _createElementBlock("div", _hoisted_5))
                              : (_openBlock(), _createElementBlock("div", _hoisted_6, _toDisplayString(col.value), 1 /* TEXT */))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "filter"]),
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.uncertain, (order) => {
                return (_openBlock(), _createBlock(_component_q_banner, {
                  key: order.id,
                  class: "q-mt-md"
                }, {
                  default: _withCtx(() => [
                    _createTextVNode(" Check track " + _toDisplayString(order.song) + " on the device. Playback was not confirmed. ", 1 /* TEXT */),
                    _createVNode(_component_q_btn, {
                      flat: "",
                      label: "Confirm observed playback",
                      onClick: $event => (_ctx.ack(order.id))
                    }, null, 8 /* PROPS */, ["onClick"])
                  ]),
                  _: 2 /* DYNAMIC */
                }, 1024 /* DYNAMIC_SLOTS */))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_7, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, " LNbits jukebox extension ", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, null, {
                    default: _withCtx(() => [
                      _cache[4] || (_cache[4] = _createTextVNode(" To use this extension you need a Spotify client ID and client secret. You get these by creating an app in the Spotify developers dashboard ", -1 /* CACHED */)),
                      _createElementVNode("a", {
                        class: "text-secondary cursor-pointer",
                        onClick: $event => (_ctx.open('https://developer.spotify.com/dashboard/applications'))
                      }, "here ", 8 /* PROPS */, _hoisted_8),
                      _cache[5] || (_cache[5] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[6] || (_cache[6] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[7] || (_cache[7] = _createTextVNode("Account requirements", -1 /* CACHED */)),
                      _cache[8] || (_cache[8] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[9] || (_cache[9] = _createTextVNode(" - Premium (paid) Spotify account. ", -1 /* CACHED */)),
                      _cache[10] || (_cache[10] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[11] || (_cache[11] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[12] || (_cache[12] = _createTextVNode("Use a simulated account during development. Review Spotify restrictions before any deployment. ", -1 /* CACHED */)),
                      _cache[13] || (_cache[13] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[14] || (_cache[14] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                      _cache[15] || (_cache[15] = _createTextVNode(" Made by, ", -1 /* CACHED */)),
                      _createElementVNode("a", {
                        class: "text-secondary cursor-pointer",
                        onClick: $event => (_ctx.open('https://twitter.com/arcbtc'))
                      }, "benarc", 8 /* PROPS */, _hoisted_9),
                      _cache[16] || (_cache[16] = _createTextVNode(". Inspired by, ", -1 /* CACHED */)),
                      _createElementVNode("a", {
                        class: "text-secondary cursor-pointer",
                        onClick: $event => (_ctx.open('https://twitter.com/pirosb3/status/1056263089128161280'))
                      }, "pirosb3", 8 /* PROPS */, _hoisted_10),
                      _cache[17] || (_cache[17] = _createTextVNode(". ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    label: "API info",
                    icon: "info"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [...(_cache[18] || (_cache[18] = [
                          _createTextVNode("Use your LNbits session to list and create jukeboxes at ", -1 /* CACHED */),
                          _createElementVNode("code", null, "/api/v1/ext/songqueue/boxes", -1 /* CACHED */),
                          _createTextVNode(". Update or delete a jukebox by appending its ID. Share the public QR with guests.", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.jukeboxDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.show) = $event),
      position: "top",
      onHide: _ctx.closeFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "full-width q-pa-md q-pt-lg q-mt-md" }, {
          default: _withCtx(() => [
            _createVNode(_component_q_stepper, {
              modelValue: _ctx.step,
              "onUpdate:modelValue": $event => ((_ctx.step) = $event),
              "active-color": "primary",
              "inactive-color": "secondary",
              vertical: "",
              animated: ""
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_step, {
                  name: 1,
                  title: "1. Pick Wallet and Price",
                  icon: "account_balance_wallet",
                  done: _ctx.step > 1
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_input, {
                      filled: "",
                      class: "q-pt-md",
                      dense: "",
                      modelValue: _ctx.jukeboxDialog.data.title,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.title) = $event),
                      modelModifiers: { trim: true },
                      label: "Jukebox name"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createVNode(_component_q_select, {
                      class: "q-pb-md q-pt-md",
                      filled: "",
                      dense: "",
                      "emit-value": "",
                      "map-options": "",
                      disable: !!_ctx.jukeboxDialog.data.sp_id,
                      modelValue: _ctx.jukeboxDialog.data.wallet,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.wallet) = $event),
                      options: _ctx.wallets,
                      label: "Wallet to use"
                    }, null, 8 /* PROPS */, ["disable", "modelValue", "onUpdate:modelValue", "options"]),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      modelValue: _ctx.jukeboxDialog.data.price,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.price) = $event),
                      modelModifiers: { trim: true },
                      type: "number",
                      min: "1",
                      max: "100000000",
                      label: "Price per track",
                      class: "q-pb-lg"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createElementVNode("div", _hoisted_11, [
                      _createElementVNode("div", _hoisted_12, [
                        (_ctx.jukeboxDialog.data.title != null && _ctx.jukeboxDialog.data.price != null && _ctx.jukeboxDialog.data.wallet != null)
                          ? (_openBlock(), _createBlock(_component_q_btn, {
                              key: 0,
                              color: "primary",
                              onClick: _ctx.nextStep
                            }, {
                              default: _withCtx(() => [...(_cache[19] || (_cache[19] = [
                                _createTextVNode("Continue", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]))
                          : (_openBlock(), _createBlock(_component_q_btn, {
                              key: 1,
                              color: "primary",
                              disable: ""
                            }, {
                              default: _withCtx(() => [...(_cache[20] || (_cache[20] = [
                                _createTextVNode("Continue", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }))
                      ]),
                      _createElementVNode("div", _hoisted_13, [
                        _createVNode(_component_q_btn, {
                          color: "primary",
                          class: "float-right",
                          onClick: _ctx.closeFormDialog
                        }, {
                          default: _withCtx(() => [...(_cache[21] || (_cache[21] = [
                            _createTextVNode("Cancel", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"])
                      ])
                    ]),
                    _cache[22] || (_cache[22] = _createElementVNode("br", null, null, -1 /* CACHED */))
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["done"]),
                _createVNode(_component_q_step, {
                  name: 2,
                  title: "2. Add API keys",
                  icon: "vpn_key",
                  done: _ctx.step > 2
                }, {
                  default: _withCtx(() => [
                    _cache[27] || (_cache[27] = _createTextVNode(" To use this extension you need a Spotify client ID and client secret. You get these by creating an app in the Spotify Developer Dashboard ", -1 /* CACHED */)),
                    _cache[28] || (_cache[28] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _cache[29] || (_cache[29] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _createVNode(_component_q_btn, {
                      color: "primary",
                      onClick: $event => (_ctx.open('https://developer.spotify.com/dashboard'))
                    }, {
                      default: _withCtx(() => [...(_cache[23] || (_cache[23] = [
                        _createTextVNode("Open the Spotify Developer Dashboard", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"]),
                    _createVNode(_component_q_input, {
                      filled: "",
                      class: "q-pb-md q-pt-md",
                      dense: "",
                      modelValue: _ctx.jukeboxDialog.data.sp_user,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.sp_user) = $event),
                      modelModifiers: { trim: true },
                      label: "Client ID"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createVNode(_component_q_input, {
                      dense: "",
                      modelValue: _ctx.jukeboxDialog.data.sp_secret,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.sp_secret) = $event),
                      filled: "",
                      type: _ctx.isPwd ? 'password' : 'text',
                      label: "Client secret"
                    }, {
                      append: _withCtx(() => [
                        _createVNode(_component_q_icon, {
                          name: _ctx.isPwd ? 'visibility_off' : 'visibility',
                          class: "cursor-pointer",
                          onClick: $event => (_ctx.isPwd = !_ctx.isPwd)
                        }, null, 8 /* PROPS */, ["name", "onClick"])
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "type"]),
                    _createElementVNode("div", _hoisted_14, [
                      _createElementVNode("div", _hoisted_15, [
                        (_ctx.jukeboxDialog.data.sp_secret != null && _ctx.jukeboxDialog.data.sp_user != null && _ctx.tokenFetched)
                          ? (_openBlock(), _createBlock(_component_q_btn, {
                              key: 0,
                              color: "primary",
                              onClick: _ctx.submitSpotifyKeys
                            }, {
                              default: _withCtx(() => [...(_cache[24] || (_cache[24] = [
                                _createTextVNode("Submit keys", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]))
                          : (_openBlock(), _createBlock(_component_q_btn, {
                              key: 1,
                              color: "primary",
                              disable: ""
                            }, {
                              default: _withCtx(() => [...(_cache[25] || (_cache[25] = [
                                _createTextVNode("Submit keys", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }))
                      ]),
                      _createElementVNode("div", _hoisted_16, [
                        _createVNode(_component_q_btn, {
                          color: "primary",
                          class: "float-right",
                          onClick: _ctx.closeFormDialog
                        }, {
                          default: _withCtx(() => [...(_cache[26] || (_cache[26] = [
                            _createTextVNode("Cancel", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"])
                      ])
                    ]),
                    _cache[30] || (_cache[30] = _createElementVNode("br", null, null, -1 /* CACHED */))
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["done"]),
                _createVNode(_component_q_step, {
                  name: 3,
                  title: "3. Add Redirect URI",
                  icon: "link",
                  done: _ctx.step > 3
                }, {
                  default: _withCtx(() => [
                    _cache[36] || (_cache[36] = _createElementVNode("p", null, " In the app go to edit-settings, set the redirect URI to this link ", -1 /* CACHED */)),
                    _createVNode(_component_q_card, {
                      class: "cursor-pointer word-break",
                      onClick: $event => (_ctx.copyText(_ctx.locationcb + _ctx.jukeboxDialog.data.sp_id, 'Link copied to clipboard!'))
                    }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_card_section, { class: "break-url" }, {
                          default: _withCtx(() => [
                            _createTextVNode(_toDisplayString(_ctx.locationcb) + _toDisplayString(_ctx.jukeboxDialog.data.sp_id), 1 /* TEXT */)
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_tooltip, null, {
                          default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                            _createTextVNode(" Click to copy URL ", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"]),
                    _cache[37] || (_cache[37] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _createVNode(_component_q_btn, {
                      color: "primary",
                      onClick: $event => (_ctx.open('https://developer.spotify.com/dashboard'))
                    }, {
                      default: _withCtx(() => [...(_cache[32] || (_cache[32] = [
                        _createTextVNode("Open the Spotify Application Settings", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["onClick"]),
                    _cache[38] || (_cache[38] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _cache[39] || (_cache[39] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _cache[40] || (_cache[40] = _createElementVNode("p", null, " After adding the redirect URI, click the \"Authorise access\" button below. ", -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_17, [
                      _createElementVNode("div", _hoisted_18, [
                        (_ctx.jukeboxDialog.data.sp_id)
                          ? (_openBlock(), _createBlock(_component_q_btn, {
                              key: 0,
                              color: "primary",
                              onClick: _ctx.authAccess
                            }, {
                              default: _withCtx(() => [...(_cache[33] || (_cache[33] = [
                                _createTextVNode("Authorise access", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]))
                          : (_openBlock(), _createBlock(_component_q_btn, {
                              key: 1,
                              color: "primary",
                              disable: ""
                            }, {
                              default: _withCtx(() => [...(_cache[34] || (_cache[34] = [
                                _createTextVNode("Authorise access", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }))
                      ]),
                      _createElementVNode("div", _hoisted_19, [
                        _createVNode(_component_q_btn, {
                          color: "primary",
                          class: "float-right",
                          onClick: _ctx.closeFormDialog
                        }, {
                          default: _withCtx(() => [...(_cache[35] || (_cache[35] = [
                            _createTextVNode("Cancel", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"])
                      ])
                    ]),
                    _cache[41] || (_cache[41] = _createElementVNode("br", null, null, -1 /* CACHED */))
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["done"]),
                _createVNode(_component_q_step, {
                  name: 4,
                  title: "4. Select Device and Playlists",
                  icon: "queue_music",
                  "active-color": "primary",
                  done: _ctx.step > 4
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_select, {
                      class: "q-pb-md q-pt-md",
                      filled: "",
                      dense: "",
                      "emit-value": "",
                      "map-options": "",
                      modelValue: _ctx.jukeboxDialog.data.sp_device,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.sp_device) = $event),
                      options: _ctx.devices,
                      label: "Device jukebox will play to"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                    _createVNode(_component_q_select, {
                      class: "q-pb-md",
                      filled: "",
                      dense: "",
                      multiple: "",
                      "emit-value": "",
                      "map-options": "",
                      modelValue: _ctx.jukeboxDialog.data.sp_playlists,
                      "onUpdate:modelValue": $event => ((_ctx.jukeboxDialog.data.sp_playlists) = $event),
                      options: _ctx.playlists,
                      label: "Playlists available to the jukebox"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                    _createElementVNode("div", _hoisted_20, [
                      _createElementVNode("div", _hoisted_21, [
                        (_ctx.jukeboxDialog.data.sp_device != null && _ctx.jukeboxDialog.data.sp_playlists != null)
                          ? (_openBlock(), _createBlock(_component_q_btn, {
                              key: 0,
                              color: "primary",
                              onClick: _ctx.createJukebox
                            }, {
                              default: _withCtx(() => [...(_cache[42] || (_cache[42] = [
                                _createTextVNode("Create Jukebox", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"]))
                          : (_openBlock(), _createBlock(_component_q_btn, {
                              key: 1,
                              color: "primary",
                              disable: ""
                            }, {
                              default: _withCtx(() => [...(_cache[43] || (_cache[43] = [
                                _createTextVNode("Create Jukebox", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }))
                      ]),
                      _createElementVNode("div", _hoisted_22, [
                        _createVNode(_component_q_btn, {
                          color: "primary",
                          class: "float-right",
                          onClick: _ctx.closeFormDialog
                        }, {
                          default: _withCtx(() => [...(_cache[44] || (_cache[44] = [
                            _createTextVNode("Cancel", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"])
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["done"])
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.qrCodeDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.qrCodeDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.qrCodeDialog.data)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg lnbits__dialog-card"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_center, null, {
                  default: _withCtx(() => [...(_cache[45] || (_cache[45] = [
                    _createElementVNode("h5", { class: "q-mb-lg" }, "Shareable Jukebox QR", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                }),
                _createVNode(_component_lnbits_qrcode, {
                  value: `${_ctx.qrCodeDialog.data.url}/ext/songqueue/${_ctx.qrCodeDialog.data.id}`
                }, null, 8 /* PROPS */, ["value"]),
                _createElementVNode("div", _hoisted_23, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: $event => (_ctx.copyText(_ctx.qrCodeDialog.data.url + '/ext/songqueue/' + _ctx.qrCodeDialog.data.id, 'Link copied to clipboard!'))
                  }, {
                    default: _withCtx(() => [...(_cache[46] || (_cache[46] = [
                      _createTextVNode(" Copy jukebox link", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: $event => (_ctx.open(_ctx.qrCodeDialog.data.url + '/ext/songqueue/' + _ctx.qrCodeDialog.data.id))
                  }, {
                    default: _withCtx(() => [...(_cache[47] || (_cache[47] = [
                      _createTextVNode("Open jukebox", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[48] || (_cache[48] = [
                      _createTextVNode("Close", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const publicView = (()=>{
const { resolveComponent: _resolveComponent, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createElementVNode: _createElementVNode, createVNode: _createVNode, withCtx: _withCtx, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, renderList: _renderList, Fragment: _Fragment, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { key: 1 }
const _hoisted_2 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_3 = { class: "col-12 col-md-7 col-lg-6 q-gutter-y-md" }
const _hoisted_4 = { key: 2 }
const _hoisted_5 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_6 = { class: "col-12 col-sm-6 col-md-5 col-lg-4" }
const _hoisted_7 = { key: 0 }
const _hoisted_8 = { class: "text-h5 q-mt-sm q-mb-xs" }
const _hoisted_9 = { class: "text-caption text-grey" }
const _hoisted_10 = { class: "row q-col-gutter-md q-mt-lg" }
const _hoisted_11 = { class: "col-12 col-md-6" }
const _hoisted_12 = { class: "col-12 col-md-6" }
const _hoisted_13 = { class: "row" }
const _hoisted_14 = { class: "col-4" }
const _hoisted_15 = ["src"]
const _hoisted_16 = { class: "col-8" }
const _hoisted_17 = { "data-layout": "title" }
const _hoisted_18 = { "data-layout": "artist" }
const _hoisted_19 = { class: "row q-mt-lg q-gutter-sm" }
const _hoisted_20 = ["textContent"]
const _hoisted_21 = { class: "text-center" }
const _hoisted_22 = { class: "row q-mt-lg q-gutter-sm" }

return function render(_ctx, _cache) {
  const _component_q_spinner = _resolveComponent("q-spinner")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_center = _resolveComponent("center")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_img = _resolveComponent("q-img")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_skeleton = _resolveComponent("q-skeleton")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_virtual_scroll = _resolveComponent("q-virtual-scroll")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_lnbits_qrcode = _resolveComponent("lnbits-qrcode")
  const _directive_ripple = _resolveDirective("ripple")

  return (_ctx.connecting)
    ? (_openBlock(), _createBlock(_component_q_spinner, { key: 0 }))
    : (!_ctx.connected)
      ? (_openBlock(), _createElementBlock("div", _hoisted_1, [
          _createElementVNode("div", _hoisted_2, [
            _createElementVNode("div", _hoisted_3, [
              _createVNode(_component_q_card, { class: "q-pa-lg" }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
                    default: _withCtx(() => [
                      _createVNode(_component_center, null, {
                        default: _withCtx(() => [
                          _cache[0] || (_cache[0] = _createElementVNode("h3", { class: "q-my-none" }, "Jukebox error", -1 /* CACHED */)),
                          _cache[1] || (_cache[1] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                          _createVNode(_component_q_icon, {
                            name: "warning",
                            class: "text-grey",
                            "data-layout": "warning"
                          }),
                          _cache[2] || (_cache[2] = _createElementVNode("h5", { class: "q-my-none" }, " Ask the host to turn on the device and launch spotify ", -1 /* CACHED */)),
                          _cache[3] || (_cache[3] = _createElementVNode("br", null, null, -1 /* CACHED */))
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ])
          ])
        ]))
      : (_openBlock(), _createElementBlock("div", _hoisted_4, [
          _createElementVNode("div", null, [
            _createElementVNode("div", _hoisted_5, [
              _createElementVNode("div", _hoisted_6, [
                _createVNode(_component_q_card, {
                  class: "my-card",
                  flat: "",
                  bordered: ""
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_card_section, { horizontal: "" }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_card_section, { class: "q-pt-xs" }, {
                          default: _withCtx(() => [
                            _cache[4] || (_cache[4] = _createElementVNode("div", { class: "text-overline" }, "Currently playing", -1 /* CACHED */)),
                            (_ctx.currentPlay)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
                                  _createElementVNode("div", _hoisted_8, _toDisplayString(_ctx.currentPlay.name), 1 /* TEXT */),
                                  _createElementVNode("div", _hoisted_9, _toDisplayString(_ctx.currentPlay.artist), 1 /* TEXT */)
                                ]))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _: 1 /* STABLE */
                        }),
                        _createVNode(_component_q_card_section, { class: "col-5 flex q-ml-auto" }, {
                          default: _withCtx(() => [
                            (_ctx.currentPlay.cover)
                              ? (_openBlock(), _createBlock(_component_q_img, {
                                  key: 0,
                                  class: "rounded-borders",
                                  src: _ctx.currentPlay.cover
                                }, null, 8 /* PROPS */, ["src"]))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _: 1 /* STABLE */
                        })
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ])
            ]),
            _createElementVNode("div", _hoisted_10, [
              _createElementVNode("div", _hoisted_11, [
                _createVNode(_component_q_card, null, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_card_section, null, {
                      default: _withCtx(() => [
                        _cache[5] || (_cache[5] = _createElementVNode("p", { "data-layout": "headline" }, "Pick a song", -1 /* CACHED */)),
                        _createVNode(_component_q_select, {
                          outlined: "",
                          modelValue: _ctx.playlist,
                          "onUpdate:modelValue": [$event => ((_ctx.playlist) = $event), _ctx.selectPlaylist],
                          "option-label": "name",
                          "option-value": "id",
                          "emit-value": "",
                          "map-options": "",
                          options: _ctx.playlists,
                          label: "playlists"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_separator),
                        (_ctx.loading)
                          ? (_openBlock(true), _createElementBlock(_Fragment, { key: 0 }, _renderList(Array.from(Array(5)), (k, i) => {
                              return (_openBlock(), _createBlock(_component_q_item, { key: i }, {
                                default: _withCtx(() => [
                                  _createVNode(_component_q_item_section, null, {
                                    default: _withCtx(() => [
                                      _createVNode(_component_q_item_label, null, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_skeleton, { type: "text" })
                                        ]),
                                        _: 1 /* STABLE */
                                      }),
                                      _createVNode(_component_q_item_label, { caption: "" }, {
                                        default: _withCtx(() => [
                                          _createVNode(_component_q_skeleton, {
                                            type: "text",
                                            width: "65%"
                                          })
                                        ]),
                                        _: 1 /* STABLE */
                                      })
                                    ]),
                                    _: 1 /* STABLE */
                                  })
                                ]),
                                _: 1 /* STABLE */
                              }))
                            }), 128 /* KEYED_FRAGMENT */))
                          : _createCommentVNode("v-if", true),
                        (!_ctx.loading && !_ctx.filteredPlaylist.length)
                          ? (_openBlock(), _createBlock(_component_q_item, { key: 1 }, {
                              default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                                _createTextVNode("No songs found", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }))
                          : _createCommentVNode("v-if", true),
                        _createVNode(_component_q_virtual_scroll, {
                          "data-layout": "songs",
                          items: _ctx.filteredPlaylist,
                          separator: ""
                        }, {
                          default: _withCtx(({ item, index }) => [
                            _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                              key: index,
                              dense: "",
                              clickable: "",
                              onClick: $event => (_ctx.payForSong(item))
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_label, null, {
                                      default: _withCtx(() => [
                                        _createTextVNode(_toDisplayString(item.name) + " - (" + _toDisplayString(item.artist) + ") ", 1 /* TEXT */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["onClick"])), [
                              [_directive_ripple]
                            ])
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["items"])
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _createVNode(_component_q_separator),
                    _createVNode(_component_q_card_section, { class: "q-mt-md" }, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_input, {
                          outlined: "",
                          modelValue: _ctx.searchPlaylist,
                          "onUpdate:modelValue": $event => ((_ctx.searchPlaylist) = $event),
                          label: "Search...",
                          maxlength: "12",
                          dense: ""
                        }, {
                          append: _withCtx(() => [
                            _createVNode(_component_q_icon, {
                              name: _ctx.searchPlaylist !== '' ? 'close' : 'search',
                              onClick: $event => (_ctx.searchPlaylist = ''),
                              class: "cursor-pointer"
                            }, null, 8 /* PROPS */, ["name", "onClick"])
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _createElementVNode("div", _hoisted_12, [
                _createVNode(_component_q_card, { class: "col-12 col-md-6 full-height" }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_card_section, null, {
                      default: _withCtx(() => [
                        _cache[7] || (_cache[7] = _createElementVNode("p", { "data-layout": "headline" }, "Playing next", -1 /* CACHED */)),
                        _createVNode(_component_q_virtual_scroll, {
                          "data-layout": "queue",
                          class: "full-height",
                          items: _ctx.queue,
                          separator: ""
                        }, {
                          default: _withCtx(({ item, index }) => [
                            _withDirectives((_openBlock(), _createBlock(_component_q_item, {
                              key: index,
                              dense: "",
                              clickable: ""
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_item_label, null, {
                                      default: _withCtx(() => [
                                        _createTextVNode(_toDisplayString(item.name) + " - (" + _toDisplayString(item.artist) + ") ", 1 /* TEXT */)
                                      ]),
                                      _: 2 /* DYNAMIC */
                                    }, 1024 /* DYNAMIC_SLOTS */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)), [
                              [_directive_ripple]
                            ])
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["items"])
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ])
            ]),
            _createVNode(_component_q_dialog, {
              modelValue: _ctx.receive.dialogues.first,
              "onUpdate:modelValue": $event => ((_ctx.receive.dialogues.first) = $event),
              position: "top"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card, { class: "q-pa-lg lnbits__dialog-card" }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
                      default: _withCtx(() => [
                        _createElementVNode("div", _hoisted_13, [
                          _createElementVNode("div", _hoisted_14, [
                            (_ctx.receive.image)
                              ? (_openBlock(), _createElementBlock("img", {
                                  key: 0,
                                  "data-layout": "cover",
                                  src: _ctx.receive.image
                                }, null, 8 /* PROPS */, _hoisted_15))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _createElementVNode("div", _hoisted_16, [
                            _createElementVNode("strong", _hoisted_17, _toDisplayString(_ctx.receive.name), 1 /* TEXT */),
                            _cache[8] || (_cache[8] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                            _createElementVNode("strong", _hoisted_18, _toDisplayString(_ctx.receive.artist), 1 /* TEXT */)
                          ])
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }),
                    _cache[10] || (_cache[10] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _createElementVNode("div", _hoisted_19, [
                      _createVNode(_component_q_btn, {
                        outline: "",
                        color: "grey",
                        onClick: $event => (_ctx.getInvoice(_ctx.receive.id))
                      }, {
                        default: _withCtx(() => [
                          _cache[9] || (_cache[9] = _createTextVNode("Play for ", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.formatBalance(_ctx.price))
                          }, null, 8 /* PROPS */, _hoisted_20)
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])
                    ])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
            _createVNode(_component_q_dialog, {
              modelValue: _ctx.receive.dialogues.second,
              "onUpdate:modelValue": $event => ((_ctx.receive.dialogues.second) = $event),
              position: "top",
              onHide: _ctx.clearReceivePoll
            }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card, { class: "q-pa-lg lnbits__dialog-card" }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_21, [
                      _createVNode(_component_lnbits_qrcode, {
                        value: `lightning:${_ctx.receive.paymentReq.toUpperCase()}`
                      }, null, 8 /* PROPS */, ["value"])
                    ]),
                    _createElementVNode("div", _hoisted_22, [
                      _createVNode(_component_q_btn, {
                        outline: "",
                        color: "grey",
                        onClick: $event => (_ctx.copyText(_ctx.receive.paymentReq))
                      }, {
                        default: _withCtx(() => [...(_cache[11] || (_cache[11] = [
                          _createTextVNode("Copy invoice", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])
                    ])
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"])
          ])
        ]))
}
})()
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

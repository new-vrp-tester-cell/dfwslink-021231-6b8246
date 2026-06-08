const child = require("df-root-ws-child");
let gitmain;
try {
  gitmain = require("df-root-ws-gitmain");
} catch (e) {
  gitmain = "ERR:" + (e && e.message ? e.message : String(e)).slice(0, 160);
}
publish("ws_link_probe").query(ctx => `select '${child}' as child_marker, '${gitmain.replace(/'/g, "''")}' as gitmain_signal`);
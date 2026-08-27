/**
 * dsh-browser-tabs — client side.
 *
 * Registers /tabs as a popupSelect command: typing /tabs opens a picker that
 * lists the browser tabs (fetched from the host route
 * /api/dsh-browser-tabs/pages). Selecting one writes its URL into the
 * composer via conversation.input.setDraft.
 *
 * Built as a DSH client bundle (window.__ModuleLoader__.load format).
 */
window.__ModuleLoader__.load({
  id: "dsh-browser-tabs",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;

    var name = "browser-tabs";
    var inject = [];

    function apply(ctx) {
      ctx.inject(["commandUi", "sessions", "conversation"], function (scope) {
        var commandUi = scope.commandUi;
        var sessions = scope.sessions;
        var conversation = scope.conversation;

        if (!commandUi || typeof commandUi.register !== "function") {
          return;
        }

        commandUi.register({
          name: "tabs",
          description: "选择浏览器标签页",
          available: function () {
            return true;
          },
          ui: {
            kind: "popupSelect",
            options: async function (session, signal) {
              var resp = await fetch("/api/dsh-browser-tabs/pages", { signal: signal });
              var data = await resp.json();
              if (!data || !Array.isArray(data.pages)) {
                return [];
              }
              return data.pages.map(function (p) {
                return {
                  id: String(p.id),
                  label: p.title,
                  detail: p.url
                };
              });
            },
            onSelect: function (option, session) {
              var actx = sessions.scope(session.sessionId);
              if (!actx) return;
              var input = conversation.input.for(actx);
              if (input && typeof input.setDraft === "function") {
                input.setDraft(option.detail || "");
              }
            }
          }
        });
      });
    }

    module.exports = { apply: apply, inject: inject, name: name };
    return module.exports;
  }
});
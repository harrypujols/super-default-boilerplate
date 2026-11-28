const FRAMEWORK = {};

// The two marked regions are rewritten by the build (`make build`, `make start`,
// `make deploy`, or `make scripts`) from the files in the js folders.
// Configure or switch this off with "scripts" in site.config.json.
// ssg:imports:begin
import components from "./app/components.js";
import breakpoint from "./directives/breakpoint.js";
import resizestop from "./directives/resizestop.js";
import retrieve from "./directives/retrieve.js";
import test from "./components/test.js";
import run from "./app/run.js";
// ssg:imports:end

((window, APP) => {
  // ssg:register:begin
  APP.directives = {
    components,
    breakpoint,
    resizestop,
    retrieve,
  };

  APP.components = {
    test,
  };

  APP.start = {
    run,
  };
  // ssg:register:end

  APP.start.run(APP);
})(window, FRAMEWORK, undefined);

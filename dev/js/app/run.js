export default (APP) => {
  // Resolve relative to this module (js/app/run.js), not the page, so it works
  // on nested pages and when the site is deployed under a pathPrefix.
  const dataFile = new URL("../json/data.json", import.meta.url);
  document.addEventListener("DOMContentLoaded", () => {
    APP.directives.retrieve(dataFile).then((result) => {
      APP.data = result;
      console.table(APP.data);
      APP.directives.components(APP);
      console.log("Components initialized");
    });
  });
};

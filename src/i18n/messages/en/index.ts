import calendar from "./calendar.json";
import common from "./common.json";
import editor from "./editor.json";
import header from "./header.json";
import jobs from "./jobs.json";
import nav from "./nav.json";
import notifications from "./notifications.json";
import pageHero from "./pageHero.json";
import search from "./search.json";
import settings from "./settings.json";
import userMenu from "./userMenu.json";

/**
 * English message catalog — one file per namespace, merged here. Must mirror the
 * namespaces in ../tr (the canonical key shape).
 */
const messages = {
  calendar,
  common,
  editor,
  header,
  jobs,
  nav,
  notifications,
  pageHero,
  search,
  settings,
  userMenu,
};

export default messages;

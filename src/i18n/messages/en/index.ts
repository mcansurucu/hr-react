import calendar from "./calendar.json";
import common from "./common.json";
import dashboard from "./dashboard.json";
import header from "./header.json";
import jobs from "./jobs.json";
import nav from "./nav.json";
import notifications from "./notifications.json";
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
  dashboard,
  header,
  jobs,
  nav,
  notifications,
  search,
  settings,
  userMenu,
};

export default messages;

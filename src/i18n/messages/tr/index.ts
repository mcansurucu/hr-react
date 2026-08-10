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
 * Türkçe mesaj kataloğu — namespace başına bir dosya, burada birleştirilir.
 * Yeni namespace ekleme: yanına `<namespace>.json` bırak, aşağıya iki satır ekle.
 * tr, anahtar şeklinin kanonik kaynağıdır (bkz. src/global.d.ts); en aynı
 * namespace'leri birebir yansıtmalıdır.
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

"use strict";
// Assemble the iPad entry only from allowlisted UI files and already staged public pages.
// Never copy the source tree, scripts, data directory or local audio to Pages.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const UI = new Set([
  "reader.js", "reader.css", "kids.js", "kids.css", "library.js", "ipad.css",
  "notes.js", "offline.js", "offline.css", "manifest.webmanifest", "sw.js",
  "icon-180.png", "icon-192.png", "icon-512.png"
]);
function publicPage(name) {
  return /^(?:index|kids|\d{2,}-[A-Za-z0-9._-]+)\.html$/.test(name);
}
function permitted(name) {
  return UI.has(name) || publicPage(name);
}
function makePage(page, file) {
  if (file === "index.html") {
    const start = page.indexOf("    const S = window.BilingualShared;");
    const end = page.lastIndexOf("</script>");
    if (start < 0 || start >= end || !page.slice(0,start).includes("const KIDS_TOTAL = ")) {
      throw Error("Unexpected library markup. Check iPad catalog integration.");
    }
    page = page.slice(0,start) + '</script>\n  <script src="./library.js">' + page.slice(end);
    page = page.replace(/<title>.*?<\/title>/, "<title>BilingoRead · 英语精读书架</title>");
  }
  if (!page.includes('<html lang="zh-CN">') || !page.includes("</head>")) throw Error("Unexpected page: "+file);
  const addon = `<meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="BilingoRead">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="theme-color" content="#153f64">
  <meta name="robots" content="noindex">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="apple-touch-icon" sizes="180x180" href="./icon-180.png">
  <link rel="icon" href="./icon-192.png">
  <link rel="stylesheet" href="./ipad.css">
  <link rel="stylesheet" href="./offline.css">
  <script defer src="./offline.js"></script><script defer src="./notes.js"></script>`;
  return page.replace('<html lang="zh-CN">','<html lang="zh-CN" class="ipad-pwa">')
    .replace(/<script>if\(\/BilingoReadApp[^\n]+<\/script>/, "")
    .replace(/(src|href)="assets\/((?:reader|kids)\.(?:js|css))(?:\?[^"]*)?"/g,'$1="./$2"')
    .replace(/src="assets\/shared-dict\.js[^"]*"/g,'src="../assets/shared-dict.js"')
    .replace(/"assets\/((?:\d{2,}|kids)\/)/g,'"../assets/$1')
    .replace('</head>', addon+'\n</head>');
}
function stageIpad(root, stage, publicFiles) {
  const src = path.join(root, "ipad");
  const out = path.join(stage, "ipad");
  if (!fs.lstatSync(src).isDirectory()) throw Error("Expected iPad source directory");
  fs.mkdirSync(out);
  const list = [];
  const hash = crypto.createHash("sha256");
  const record = (name, contents) => {
    hash.update(name).update("\0").update(contents);
    list.push(name);
  };
  for (const file of [...UI].sort()) {
    const original = path.join(src, file);
    if (!fs.lstatSync(original).isFile()) throw Error("Invalid iPad source: "+file);
    if (file === "sw.js") continue;
    const content = fs.readFileSync(original);
    fs.writeFileSync(path.join(out, file), content);
    record(file, content);
  }
  for (const file of [...publicFiles].sort()) {
    const staged = path.join(stage,file);
    if (publicPage(file)) {
      const html = makePage(fs.readFileSync(staged,"utf8"), file);
      fs.writeFileSync(path.join(out,file),html);
      record(file === "index.html" ? "./" : file.slice(0,-5),html);
    } else if (file === "assets/shared-dict.js" || /^assets\/(?:\d{2,}|kids)\/.+\.(png|gif|jpg|webp|jpeg)$/i.test(file)) {
      record("../"+file, fs.readFileSync(staged));
    }
  }
  const source = fs.readFileSync(path.join(src,"sw.js"),"utf8");
  const version = hash.update(source).digest("hex").slice(0,20);
  const worker = source.replace("__REVISION__",version).replace("__READING_FILES__",() => JSON.stringify(list));
  new Function(worker);
  fs.writeFileSync(path.join(out,"sw.js"),worker);
}
module.exports = { permitted, stageIpad };

(() => {
  "use strict";
  const AUDIO = "br-ipad-audio-1";
  const ORIGIN = "https://audio.bilingoread.tech/";
  const library = "br-ipad-books-";
  let busy = false, available = false, controller;
  const dialog = document.createElement("dialog");
  dialog.id = "br-downloads";
  dialog.setAttribute("aria-labelledby","br-title");
  dialog.innerHTML = `<form method="dialog"><h2 id="br-title">离线与安装</h2><button aria-label="关闭">关闭</button></form>
    <section><h3>书架与图文</h3><p id="br-status" role="status">正在检查离线内容…</p></section>
    <section id="br-track" hidden><h3 id="br-track-title"></h3><p id="br-details" role="status"></p>
    <progress hidden></progress><div><button id="br-save">下载本档音频</button><button id="br-remove" hidden>移除本档下载</button></div></section>
    <section id="br-help"><h3>在 iPad 上安装</h3><p>用 Safari 打开本页，轻点共享 → 查看更多 → 添加到主屏幕。若看到「作为网页 App 打开」，请开启后添加。</p>
    <p>第一次从主屏幕打开时请保持联网。请在主屏幕版本中下载音频，Safari 和主屏幕的本地数据可能不同。</p></section>
    <small>阅读记录保存在当前设备。仅下载的音频可以离线播放，在线查词仍需联网。设备存储紧张或清除网站数据时，离线内容可能被移除。</small>`;
  document.body.append(dialog);
  const q = s => dialog.querySelector(s);
  const status = q("#br-status"), detail = q("#br-details"), bar = q("progress");
  const save = q("#br-save"), remove = q("#br-remove");
  const standalone = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  q("#br-help").hidden = standalone;
  let tracks = [], label = "";
  const trackInfo = () => window.brAudioSelection?.();
  async function refresh() {
    if (busy) return;
    const info = trackInfo();
    q("#br-track").hidden = !info?.urls?.length;
    if (!info?.urls?.length) return;
    tracks = [...new Set(info.urls.map(x => new URL(x, ORIGIN).href)
      .filter(x => x.startsWith(ORIGIN + "assets/audio/") && x.endsWith(".mp3")))];
    label = info.label;
    q("#br-track-title").textContent = label;
    save.disabled = true;
    remove.hidden = true;
    detail.textContent = "正在核对已下载的音频…";
    if (!available) { detail.textContent = "请等图文离线准备完成后再下载音频。"; return; }
    const cache = await caches.open(AUDIO);
    const keys = new Set((await cache.keys()).map(r => r.url));
    const count = tracks.filter(x => keys.has(x)).length;
    detail.textContent = count === tracks.length ? "本档已可离线听读 · " + count + " 段" : "已下载 " + count + " / " + tracks.length + " 段。请留在本页直到完成。";
    save.disabled = count === tracks.length;
    save.textContent = count === tracks.length ? "下载完成" : (count ? "继续下载" : "下载本档音频");
    remove.hidden = !count;
    remove.textContent = "移除本档下载";
  }
  function failure() { detail.textContent = "未能访问本机存储。请退出无痕浏览或检查可用空间。"; }
  window.openBilingoDownloads = () => {
    if (!dialog.open) dialog.showModal();
    refresh().catch(failure);
  };
  remove.onclick = async () => {
    if (busy) return;
    if (remove.textContent !== "确认移除本档音频") { remove.textContent = "确认移除本档音频"; return; }
    try {
      const cache = await caches.open(AUDIO);
      await Promise.all(tracks.map(url => cache.delete(url)));
      await refresh();
    } catch { failure(); }
  };
  save.onclick = async () => {
    if (busy) { controller.abort(); return; }
    busy = true;
    controller = new AbortController();
    save.textContent = "暂停下载";
    remove.hidden = true;
    bar.hidden = false;
    bar.max = tracks.length;
    bar.value = 0;
    let stopped = false, failures = 0, index = 0, done = 0;
    const signal = controller.signal;
    try {
      const cache = await caches.open(AUDIO);
      async function worker() {
        while (!signal.aborted && index < tracks.length && failures < 4) {
          const url = tracks[index++];
          try {
            if (!(await cache.match(url))) {
              const r = await fetch(url,{mode:"cors",credentials:"omit",signal,cache:"no-store"});
              if (r.status !== 200 || !r.headers.get("content-type")?.startsWith("audio/")) throw Error("audio");
              const bytes = await r.arrayBuffer();
              if (!bytes.byteLength) throw Error("empty audio");
              await cache.put(url,new Response(bytes,{headers:{"Content-Type":"audio/mpeg","Content-Length":String(bytes.byteLength),"Accept-Ranges":"bytes"}}));
            }
            bar.value = ++done;
            detail.textContent = done + " / " + tracks.length + " 段 · 请留在本页";
          } catch { if (!signal.aborted) failures++; }
        }
      }
      await Promise.all([worker(),worker(),worker()]);
      stopped = signal.aborted;
    } catch { failures++; }
    finally {
      bar.hidden = true;
      busy = false;
      try { await refresh(); } catch { failure(); }
      if (stopped) detail.textContent += " 已暂停。";
      else if (failures) detail.textContent += " 部分音频未下载，请检查网络与剩余空间后重试。";
    }
  };
  async function initialise() {
    if (!("serviceWorker" in navigator) || !window.isSecureContext || !window.caches) {
      status.textContent = "请通过 HTTPS 在 Safari 打开，当前仅支持在线阅读。"; return;
    }
    const reg = await navigator.serviceWorker.register("./sw.js", {scope:"./",updateViaCache:"none"});
    if (!reg.active) status.textContent = "正在离线保存文章、绘本插图和词典。首次请保持联网。";
    const watch = w => w?.addEventListener("statechange", () => {
      if (w.state === "redundant" && !reg.active) status.textContent = "图文未保存完整，请检查网络和存储空间，再重新打开。";
      if (w.state === "installed" && reg.active) status.textContent = "新版已下载。关闭所有 iPad 阅读窗口后重新打开即可更新。";
    });
    watch(reg.installing);
    reg.addEventListener("updatefound", () => watch(reg.installing));
    await navigator.serviceWorker.ready;
    const keys = await caches.keys();
    available = keys.some(k => k.startsWith(library));
    status.textContent = reg.waiting ? "新版已下载，关闭所有阅读窗口并重新打开即可更新。" :
      available ? "全站文章、绘本和词典已可离线阅读。打开文章或绘本后可下载对应音频。" : "离线内容已被清理，请联网后刷新。";
    if (dialog.open) await refresh();
  }
  initialise().catch(() => { status.textContent = "离线准备失败。请检查网络或存储空间，再重新打开。"; });
})();

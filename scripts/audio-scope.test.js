"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { parseCliArgs, buildExecutionPlan } = require("./publish-pipeline");
const { planAudio } = require("./sync-r2-audio");

function fixture(t) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "audio-test-")));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  function put(rel, data) {
    const name = path.join(root, rel);
    fs.mkdirSync(path.dirname(name), { recursive: true });
    fs.writeFileSync(name, data ? JSON.stringify(data) : Buffer.alloc(512));
  }
  put(".r2-manifest.json", { "assets/audio/99/p000.mp3": 500 });
  put("data/catalog.json", ["01", "02"].map(num => ({ num, dataFile: num + ".json" })));
  put("data/01.json", { num: "01", P: [["p", "Hi"], ["img", "image"], ["p", "  "]],
    LEVELS: { lv1: { P: [["p", "one"]] }, lv2: { P: [["p", "two"]] } } });
  put("data/02.json", { num: "02", P: [["p", "other"]] });
  put("data/kids-stories.json", [{ id: "kids-01", audioDir: "assets/audio/kids/01",
    sentences: [{ en: "Hi!" }], storyQuiz: { qEn: "?" } }]);
  for (const key of ["01/p000", "01/p001", "01/p002", "01/tmp", "01-lv1/p000", "01-lv2/p000",
    "02/p000", "99/p000", "kids/01/s0", "kids/01/quiz", "kids/words/hi", "kids/words/other"]) {
    put("assets/audio/" + key + ".mp3");
  }
  const keys = (...args) => planAudio(root, args).pending.map(x => x.key);
  return { root, put, keys };
}

test("只允许本篇三档有效文本，不上传图片、空段、测试音频和其他已登记篇目", t => {
  const { keys } = fixture(t);
  assert.deepEqual(keys("--audio", "01,01"), ["assets/audio/01/p000.mp3",
    "assets/audio/01-lv1/p000.mp3", "assets/audio/01-lv2/p000.mp3"]);
  assert.throws(() => keys("--audio", "01,99"), /未登记/);
});

test("绘本仅包含本篇句子、问答与新增词音，重做不覆盖共享词音", t => {
  const { put, keys } = fixture(t);
  const story = ["assets/audio/kids/01/s0.mp3", "assets/audio/kids/01/quiz.mp3"];
  assert.deepEqual(keys("--audio", "kids-01"), [...story, "assets/audio/kids/words/hi.mp3"]);
  put(".r2-manifest.json", { "assets/audio/kids/words/hi.mp3": 510 });
  assert.deepEqual(keys("--audio", "kids-01", "--replace-audio"), story);
});

test("已同步跳过，历史变化需限定范围，清单异常不启动", t => {
  const { keys, put } = fixture(t);
  const key = "assets/audio/02/p000.mp3";
  put(".r2-manifest.json", { [key]: 512 });
  assert.deepEqual(keys("--audio", "02"), []);
  put(".r2-manifest.json", { [key]: 511 });
  assert.throws(() => keys("--audio", "02"), /历史音频/);
  assert.deepEqual(keys("--audio", "02", "--replace-audio"), [key]);
  put(".r2-manifest.json", {});
  assert.throws(() => keys("--audio", "02"), /清单/);
});

test("错误目录、软链接和空范围不能扩展权限", t => {
  const { root, keys, put } = fixture(t);
  for (const args of [[], ["--force"], ["--replace-audio"], ["--audio", "../01"]]) {
    assert.throws(() => keys(...args));
  }
  put("data/01.json", { num: "01", P: [["p", "X"]], audioDir: "assets/audio/02" });
  assert.throws(() => keys("--audio", "01"), /目录不符/);
  const f = path.join(root, "assets/audio/02/p000.mp3");
  fs.unlinkSync(f);
  fs.symlinkSync("../01/p000.mp3", f);
  assert.throws(() => keys("--audio", "02"), /常规文件/);
});

test("部署显式传递音频范围，不能混入付费生成步骤", () => {
  const deploy = ["--apply", "--deploy"];
  for (const args of [[], ["--article", "01"], ["--replace-audio"], ["--skip-audio", "--audio", "01"]]) {
    assert.throws(() => parseCliArgs([...deploy, ...args]));
  }
  const steps = buildExecutionPlan(parseCliArgs([...deploy, "--audio", "01,kids-01"]));
  assert.deepEqual(steps.find(s => s.id === "sync-r2").args,
    ["scripts/sync-r2-audio.js", "--audio", "01,kids-01"]);
  assert.ok(!steps.some(s => /generate-|enrich-/.test(s.displayCmd)));
  assert.ok(buildExecutionPlan(parseCliArgs([...deploy, "--skip-audio"])).find(s => s.id === "sync-r2").skipped);
});

test("模拟中断只记录成功上传的对象，失败请求不会自动重放", t => {
  const { root } = fixture(t);
  const { spawnSync } = require("node:child_process");
  const entry = path.join(root, "scripts/sync-r2-audio.js");
  fs.mkdirSync(path.dirname(entry));
  fs.copyFileSync(require.resolve("./sync-r2-audio"), entry);
  const mock = path.join(root, "mock.cjs");
  fs.writeFileSync(mock, `
    global.fetch = async (url, request) => {
      if (request.method !== "PUT") throw Error("unexpected operation");
      const key = url.split("/objects/")[1];
      console.log("mock PUT", key);
      if (key.includes("-lv1/")) throw Error("connection lost");
      return { ok: true };
    };
  `);
  const result = spawnSync(process.execPath, ["--require", mock, entry, "--audio", "01"], {
    cwd: root, encoding: "utf8", env: { HOME: root, CLOUDFLARE_API_TOKEN: "offline-fixture" }
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /先核对远端/);
  assert.equal(result.stdout.split("mock PUT").length - 1, 3);
  const after = JSON.parse(fs.readFileSync(path.join(root, ".r2-manifest.json")));
  assert.deepEqual(after, { "assets/audio/99/p000.mp3": 500,
    "assets/audio/01/p000.mp3": 512, "assets/audio/01-lv2/p000.mp3": 512 });
});

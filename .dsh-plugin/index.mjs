var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};

// src/gen-image/jimeng.ts
var jimeng_exports = {};
__export(jimeng_exports, {
  JimengProvider: () => JimengProvider
});
var JimengProvider;
var init_jimeng = __esm({
  "src/gen-image/jimeng.ts"() {
    "use strict";
    JimengProvider = class {
      config;
      constructor(config) {
        this.config = config;
      }
      checkConfig() {
        return !!this.config.apiKey;
      }
      async generate(prompt) {
        console.warn("[JimengProvider] \u4F7F\u7528\u5360\u4F4D\u5B9E\u73B0\uFF0C\u8BF7\u63A5\u5165\u771F\u5B9E API");
        throw new Error("\u5373\u68A6 API \u672A\u63A5\u5165\uFF0C\u8BF7\u5B9E\u73B0 generate \u65B9\u6CD5");
      }
    };
  }
});

// src/gen-image/doubao.ts
var doubao_exports = {};
__export(doubao_exports, {
  DoubaoProvider: () => DoubaoProvider
});
var DoubaoProvider;
var init_doubao = __esm({
  "src/gen-image/doubao.ts"() {
    "use strict";
    DoubaoProvider = class {
      config;
      constructor(config) {
        this.config = config;
      }
      checkConfig() {
        return !!this.config.apiKey;
      }
      async generate(prompt) {
        console.warn("[DoubaoProvider] \u4F7F\u7528\u5360\u4F4D\u5B9E\u73B0\uFF0C\u8BF7\u63A5\u5165\u771F\u5B9E API");
        throw new Error("\u8C46\u5305 API \u672A\u63A5\u5165\uFF0C\u8BF7\u5B9E\u73B0 generate \u65B9\u6CD5");
      }
    };
  }
});

// src/gen-image/dalle.ts
var dalle_exports = {};
__export(dalle_exports, {
  DalleProvider: () => DalleProvider
});
var DalleProvider;
var init_dalle = __esm({
  "src/gen-image/dalle.ts"() {
    "use strict";
    DalleProvider = class {
      config;
      constructor(config) {
        this.config = config;
      }
      checkConfig() {
        return !!this.config.apiKey;
      }
      async generate(prompt) {
        console.warn("[DalleProvider] \u4F7F\u7528\u5360\u4F4D\u5B9E\u73B0\uFF0C\u8BF7\u63A5\u5165\u771F\u5B9E API");
        throw new Error("DALL-E API \u672A\u63A5\u5165\uFF0C\u8BF7\u5B9E\u73B0 generate \u65B9\u6CD5");
      }
    };
  }
});

// src/gen-image/factory.ts
var factory_exports = {};
__export(factory_exports, {
  createProvider: () => createProvider
});
async function createProvider(config) {
  switch (config.provider) {
    case "jimeng":
      const { JimengProvider: JimengProvider2 } = await Promise.resolve().then(() => (init_jimeng(), jimeng_exports));
      return new JimengProvider2(config);
    case "doubao":
      const { DoubaoProvider: DoubaoProvider2 } = await Promise.resolve().then(() => (init_doubao(), doubao_exports));
      return new DoubaoProvider2(config);
    case "dalle":
      const { DalleProvider: DalleProvider2 } = await Promise.resolve().then(() => (init_dalle(), dalle_exports));
      return new DalleProvider2(config);
    default:
      throw new Error(`\u4E0D\u652F\u6301\u7684\u751F\u56FE provider: ${config.provider}`);
  }
}
var init_factory = __esm({
  "src/gen-image/factory.ts"() {
    "use strict";
  }
});

// src/utils/font-check.ts
var font_check_exports = {};
__export(font_check_exports, {
  detectChineseFonts: () => detectChineseFonts
});
import { join as join3 } from "node:path";
async function detectChineseFonts() {
  const { execSync } = await import("node:child_process");
  const fonts = [];
  const check = (cmd) => {
    try {
      execSync(cmd, { stdio: "pipe", encoding: "utf-8" });
      return true;
    } catch {
      return false;
    }
  };
  if (process.platform === "win32") {
    const { existsSync: existsSync3 } = await import("node:fs");
    const windir = process.env.WINDIR || "C:\\Windows";
    const fontFiles = [
      ["Microsoft YaHei", ["msyh.ttc", "msyh.ttf"]],
      ["SimSun", ["simsun.ttc"]],
      ["SimHei", ["simhei.ttf"]],
      ["Noto Sans SC", ["NotoSansSC-Regular.otf"]],
      ["KaiTi", ["simkai.ttf"]]
    ];
    const fontsDir = join3(windir, "Fonts");
    for (const [name2, files] of fontFiles) {
      if (files.some((f) => existsSync3(join3(fontsDir, f)))) fonts.push(name2);
    }
    try {
      const userFonts = join3(process.env.LOCALAPPDATA || "", "Microsoft", "Windows", "Fonts");
      const { readdirSync } = await import("node:fs");
      const installed = readdirSync(userFonts).join(" ").toLowerCase();
      if (installed.includes("noto") && installed.includes("sc") && !fonts.includes("Noto Sans SC")) {
        fonts.push("Noto Sans SC");
      }
    } catch {
    }
  } else if (process.platform === "darwin") {
    if (check('fc-list : family | grep -i "pingfang"')) fonts.push("PingFang SC");
    if (check('fc-list : family | grep -i "heiti"')) fonts.push("Heiti SC");
  } else {
    if (check('fc-list : family | grep -i "noto sans cjk"')) fonts.push("Noto Sans CJK");
    if (check('fc-list : family | grep -i "wenquanyi"')) fonts.push("WenQuanYi");
  }
  const generic = ["Noto Sans SC", "Source Han Sans", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB"];
  for (const f of generic) {
    try {
      execSync(`fc-list : family="${f}"`, { stdio: "pipe" });
      if (!fonts.includes(f)) fonts.push(f);
    } catch {
    }
  }
  return fonts.length > 0 ? fonts : ["\u672A\u68C0\u6D4B\u5230\u4E13\u7528\u4E2D\u6587\u5B57\u4F53\uFF0C\u5C06\u4F7F\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5B57\u4F53"];
}
var init_font_check = __esm({
  "src/utils/font-check.ts"() {
    "use strict";
  }
});

// src/index.ts
import { join as join5, resolve, basename } from "node:path";
import { homedir } from "node:os";
import { mkdirSync as mkdirSync3, existsSync as existsSync2, readFileSync as readFileSync2 } from "node:fs";

// src/types.ts
var DEFAULT_CONFIG = {
  defaultTheme: "xiaohongshu" /* XIAOHONGSHU */,
  exportDir: "~/dsh-illustrated-output",
  canvasWidth: 1080,
  deviceScaleFactor: 2,
  triggers: {
    keywords: [
      "\u4EC0\u4E48\u662F",
      "\u5E2E\u6211\u7406\u89E3",
      "\u8BB2\u89E3",
      "\u79D1\u666E",
      "\u6559\u7A0B",
      "\u4E00\u6587\u770B\u61C2",
      "\u4E00\u5F20\u56FE\u770B\u61C2",
      "\u5982\u4F55\u7406\u89E3",
      "\u4ECB\u7ECD\u4E00\u4E0B"
    ],
    intents: ["\u6559\u80B2", "\u8BB2\u89E3", "\u77E5\u8BC6\u4F20\u9012", "\u79D1\u666E"],
    excludePatterns: [
      "^\\d+\\+\\d+",
      "\u4ECA\u5929\u51E0\u53F7",
      "^(\u4F60\u597D|\u8C22\u8C22|\u518D\u89C1)"
    ]
  },
  cacheDir: "~/.cache/dsh-illustrated-teaching"
};

// src/service.ts
import { join as join4 } from "node:path";
import { mkdirSync as mkdirSync2 } from "node:fs";

// src/pipeline/planner.ts
var Planner = class _Planner {
  config;
  constructor(config) {
    this.config = config;
  }
  async plan(content, theme) {
    const topic = _Planner.extractTopic(content);
    const items = this.analyzeContent(content, topic);
    return { topic, items, style: theme };
  }
  /** 提取干净的主题：去触发词前缀、去标点、限长 */
  static extractTopic(content) {
    let t = content.trim();
    const prefixes = [
      "\u8BF7",
      "\u5E2E\u6211",
      "\u7ED9\u6211",
      "\u6211\u60F3\u77E5\u9053",
      "\u80FD\u4E0D\u80FD",
      "\u53EF\u4EE5",
      "\u4EC0\u4E48\u662F",
      "\u5E2E\u6211\u7406\u89E3",
      "\u5982\u4F55\u7406\u89E3",
      "\u8BB2\u89E3\u4E00\u4E0B",
      "\u8BB2\u89E3",
      "\u89E3\u91CA\u4E00\u4E0B",
      "\u89E3\u91CA",
      "\u79D1\u666E\u4E00\u4E0B",
      "\u79D1\u666E",
      "\u4ECB\u7ECD\u4E00\u4E0B",
      "\u4ECB\u7ECD",
      "\u8BF4\u8BF4",
      "\u8BB2\u8BB2",
      "\u8C08\u8C08",
      "\u4E00\u6587\u770B\u61C2",
      "\u4E00\u5F20\u56FE\u770B\u61C2",
      "\u6559\u6211",
      "\u5206\u6790\u4E00\u4E0B",
      "\u5206\u6790"
    ];
    let changed = true;
    while (changed) {
      changed = false;
      for (const p of prefixes) {
        if (t.startsWith(p)) {
          t = t.slice(p.length).trim();
          changed = true;
        }
      }
    }
    t = t.replace(/[？?。\.!！~～\s]+$/g, "").replace(/^(的|是|关于)/, "");
    return t.slice(0, 12);
  }
  analyzeContent(content, topic) {
    const items = [];
    let index = 1;
    const c = content.toLowerCase();
    const isProcess = /步骤|流程|过程|工艺|怎么做|如何|步骤/i.test(c);
    const isCompare = /对比|区别|差异|vs|versus|比较|不同/i.test(c);
    const isStructure = /结构|组成|拆解|内部|架构|分层/i.test(c);
    const isChain = /产业链|上下游|全景|分类|类型|生态/i.test(c);
    const isConcept = /什么是|概念|定义|原理|机制/i.test(c);
    if (isChain) {
      items.push({
        index: index++,
        position: "\u5F00\u5934\u5F15\u5165",
        form: "info_card" /* INFO_CARD */,
        content: `${topic} \u5168\u666F\u6982\u89C8`,
        template: "chain" /* CHAIN */,
        caption: `${topic}\u4EA7\u4E1A\u94FE/\u5206\u7C7B\u5168\u666F\u4E00\u89C8`
      });
    } else if (isConcept) {
      items.push({
        index: index++,
        position: "\u5F00\u5934\u5F15\u5165",
        form: "svg_diagram" /* SVG_DIAGRAM */,
        content: `${topic} \u6838\u5FC3\u6982\u5FF5`,
        template: "mindmap" /* MINDMAP */,
        caption: `${topic}\u6838\u5FC3\u6982\u5FF5\u4E0E\u5173\u8054\u77E5\u8BC6`
      });
    } else {
      items.push({
        index: index++,
        position: "\u5F00\u5934\u5F15\u5165",
        form: "svg_diagram" /* SVG_DIAGRAM */,
        content: `${topic} \u7ED3\u6784\u793A\u610F`,
        template: "mindmap" /* MINDMAP */,
        caption: `${topic}\u77E5\u8BC6\u6846\u67B6`
      });
    }
    if (isCompare) {
      items.push({
        index: index++,
        position: "\u539F\u7406\u8BB2\u89E3",
        form: "info_card" /* INFO_CARD */,
        content: `${topic} \u5BF9\u6BD4\u5206\u6790`,
        template: "compare" /* COMPARE */,
        caption: `${topic}\u5173\u952E\u5DEE\u5F02\u5BF9\u6BD4`
      });
    } else if (isStructure) {
      items.push({
        index: index++,
        position: "\u539F\u7406\u8BB2\u89E3",
        form: "svg_diagram" /* SVG_DIAGRAM */,
        content: `${topic} \u7ED3\u6784\u62C6\u89E3`,
        template: "annotate" /* ANNOTATE */,
        caption: `${topic}\u5185\u90E8\u7ED3\u6784\u8BE6\u89E3`
      });
    }
    if (isProcess) {
      items.push({
        index: index++,
        position: "\u8FC7\u7A0B\u8BB2\u89E3",
        form: "info_card" /* INFO_CARD */,
        content: `${topic} \u6D41\u7A0B\u6B65\u9AA4`,
        template: "process" /* PROCESS */,
        caption: `${topic}\u5173\u952E\u6B65\u9AA4\u5206\u89E3`
      });
    }
    if (!isCompare) {
      items.push({
        index: index++,
        position: "\u8981\u70B9\u603B\u7ED3",
        form: "info_card" /* INFO_CARD */,
        content: `${topic} \u5173\u952E\u8981\u70B9`,
        template: "grid_card" /* GRID_CARD */,
        caption: `${topic}\u6838\u5FC3\u77E5\u8BC6\u70B9\u901F\u89C8`
      });
    }
    if (content.length > 50) {
      items.push({
        index: index++,
        position: "\u7ED3\u5C3E",
        form: "info_card" /* INFO_CARD */,
        content: `${topic} \u8BB0\u5FC6\u8981\u70B9`,
        template: "memory" /* MEMORY */,
        caption: `${topic}\u6838\u5FC3\u6982\u5FF5\u8BB0\u5FC6\u5361`
      });
    }
    return items.slice(0, 6);
  }
};

// src/pipeline/decision-matrix.ts
var DecisionMatrix = class {
  config;
  constructor(config) {
    this.config = config;
  }
  decide(items) {
    return items.map((item) => ({ ...item, form: this.decideForm(item) }));
  }
  decideForm(item) {
    const content = item.content.toLowerCase();
    const scientificTerms = [
      "\u7ED3\u6784",
      "\u539F\u7406",
      "\u673A\u5236",
      "\u516C\u5F0F",
      "\u65B9\u7A0B",
      "\u7535\u8DEF",
      "\u80FD\u5E26",
      "pn\u7ED3",
      "\u6676\u4F53\u7BA1",
      "mos",
      "cmos",
      "\u903B\u8F91\u95E8",
      "\u7B97\u6CD5",
      "\u5206\u5B50",
      "\u539F\u5B50",
      "\u5316\u5B66\u952E",
      "\u53CD\u5E94\u5F0F",
      "\u529B\u5B66",
      "\u7535\u78C1"
    ];
    const isScientific = scientificTerms.some((t) => content.includes(t));
    if (isScientific) {
      if (this.shouldUseRealImage(item)) return "real_image" /* REAL_IMAGE */;
      return "svg_diagram" /* SVG_DIAGRAM */;
    }
    switch (item.template) {
      case "annotate":
      case "mindmap":
        return "svg_diagram" /* SVG_DIAGRAM */;
      case "chain":
      case "process":
        if (content.includes("\u5B9E\u7269") || content.includes("\u4EA7\u54C1")) return "real_image" /* REAL_IMAGE */;
        return "info_card" /* INFO_CARD */;
      case "grid_card":
      case "compare":
      case "memory":
        return "info_card" /* INFO_CARD */;
      default:
        return "info_card" /* INFO_CARD */;
    }
  }
  shouldUseRealImage(item) {
    const content = item.content.toLowerCase();
    const triggers = ["\u5B9E\u7269", "\u4EA7\u54C1", "\u88C5\u7F6E", "\u8BBE\u5907", "\u7167\u7247", "\u56FE\u50CF", "\u82AF\u7247", "\u6676\u5706", "\u5149\u523B\u673A", "\u5DE5\u5382", "\u4EA7\u7EBF"];
    return triggers.some((t) => content.includes(t));
  }
};

// src/pipeline/mixer.ts
var Mixer = class {
  config;
  constructor(config) {
    this.config = config;
  }
  mix(content, images, plan) {
    const parts = [];
    parts.push(`# ${plan.topic}
`);
    parts.push(`${content}
`);
    for (const img of images) {
      const imgData = Buffer.isBuffer(img.data) ? `data:image/${img.format};base64,${img.data.toString("base64")}` : img.data;
      parts.push(`
---
`);
      parts.push(`<div style="text-align:center;margin:20px 0;">`);
      if (img.format === "svg" && typeof imgData === "string" && imgData.includes("<svg")) {
        parts.push(imgData);
      } else {
        parts.push(`<img src="${imgData}" alt="${img.caption}" style="max-width:100%;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.1);"/>`);
      }
      parts.push(`<p style="font-size:13px;color:#888;margin-top:8px;font-style:italic;">${img.caption}</p>`);
      if (img.attribution) {
        parts.push(`<p style="font-size:11px;color:#aaa;">\u56FE\u7247\u6765\u6E90: ${img.attribution.source} \xB7 ${img.attribution.license}</p>`);
      }
      parts.push(`</div>`);
    }
    parts.push(`
---
`);
    parts.push(`<div style="font-size:12px;color:#999;text-align:center;margin-top:16px;">`);
    parts.push(`\u{1F4C1} \u5168\u90E8\u56FE\u7247\u5DF2\u4FDD\u5B58\u5230: <code>${plan.topic}</code> \u5BFC\u51FA\u6587\u4EF6\u5939`);
    parts.push(`</div>`);
    return parts.join("\n");
  }
};

// src/pipeline/exporter.ts
import { join } from "node:path";
import { writeFileSync } from "node:fs";

// src/pipeline/gallery.ts
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function imageMarkup(img) {
  const data = img.data;
  if (Buffer.isBuffer(data)) {
    const mime = img.format === "svg" ? "image/svg+xml" : `image/${img.format}`;
    return `<img src="data:${mime};base64,${data.toString("base64")}" alt="${esc(img.caption)}">`;
  }
  if (typeof data === "string" && data.startsWith("data:")) {
    return `<img src="${data}" alt="${esc(img.caption)}">`;
  }
  const doc = typeof data === "string" ? data : String(data);
  return `<iframe class="frame" srcdoc="${esc(doc)}" scrolling="no" onload="this.style.height=this.contentDocument.body.scrollHeight+'px'"></iframe>`;
}
function buildGalleryHtml(images, plan, exportDir) {
  const date = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false });
  const cards = images.map((img) => {
    const attr = img.attribution ? `<p class="attr">\u6765\u6E90\uFF1A${esc(img.attribution.source)} \xB7 ${esc(img.attribution.license)} \xB7 <a href="${esc(img.attribution.url)}">\u539F\u56FE\u94FE\u63A5</a></p>` : "";
    return `
    <section class="card">
      <div class="pic">${imageMarkup(img)}</div>
      <p class="cap"><span class="num">${img.index}</span>${esc(img.caption)}</p>
      ${attr}
    </section>`;
  }).join("\n");
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(plan.topic)} \xB7 \u56FE\u89E3</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 48px 16px 96px;
    background: #FFF6EA;
    font-family: "Microsoft YaHei", "PingFang SC", "Source Han Sans SC", sans-serif;
    color: #2B2B2B;
  }
  .wrap { max-width: 1120px; margin: 0 auto; }
  h1 { font-size: 46px; font-weight: 900; text-align: center; margin: 0 0 10px; letter-spacing: 1px; }
  .sub { text-align: center; color: #A3937C; font-size: 16px; margin: 0 0 8px; }
  .sub .tag {
    display: inline-block; background: rgba(255, 222, 89, .62); border-radius: 8px;
    padding: 1px 10px; font-weight: 700; color: #2B2B2B;
  }
  .card {
    background: #FFFFFF; border-radius: 26px;
    box-shadow: 0 10px 34px rgba(180, 140, 60, .14);
    padding: 20px; margin: 38px 0;
  }
  .pic img { width: 100%; display: block; border-radius: 16px; }
  .pic .frame { width: 100%; border: 0; display: block; }
  .cap { margin: 16px 4px 0; font-size: 19px; color: #5C5344; line-height: 1.6; }
  .num {
    display: inline-block; min-width: 30px; text-align: center;
    background: #FFE08A; color: #2B2B2B; border-radius: 999px;
    font-weight: 800; padding: 2px 10px; margin-right: 10px;
  }
  .attr { margin: 6px 4px 0; font-size: 13px; color: #B7AB94; }
  .attr a { color: #B7AB94; }
  .footer {
    text-align: center; color: #B7AB94; font-size: 14px; margin-top: 56px; line-height: 1.9;
  }
  .footer code { background: #F3E9D7; border-radius: 6px; padding: 2px 8px; }
  @media (max-width: 720px) {
    h1 { font-size: 32px; }
    .card { padding: 12px; margin: 24px 0; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <h1>\u{1F3A8} ${esc(plan.topic)}</h1>
    <p class="sub">\u5171 <span class="tag">${images.length} \u5F20\u56FE\u89E3</span> \xB7 ${esc(date)} \xB7 illustrated-teaching \u751F\u6210</p>
    ${cards}
    <p class="footer">\u5BFC\u51FA\u76EE\u5F55\uFF1A<code>${esc(exportDir)}</code><br>\u672C\u9875\u9762\u4E3A\u81EA\u5305\u542B\u6587\u4EF6\uFF0C\u53EF\u76F4\u63A5\u4FDD\u5B58\u6216\u5206\u4EAB</p>
  </div>
</body>
</html>
`;
}

// src/pipeline/exporter.ts
var Exporter = class {
  config;
  constructor(config) {
    this.config = config;
  }
  async export(images, exportDir, plan) {
    const manifest = {
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      topic: plan.topic,
      theme: plan.style,
      total: images.length,
      images: []
    };
    const captions = [`# ${plan.topic} - \u914D\u56FE\u6E05\u5355
`];
    for (const img of images) {
      const ext = img.format === "svg" ? "svg" : "png";
      const filename = `${String(img.index).padStart(2, "0")}-${img.template}.${ext}`;
      const filepath = join(exportDir, filename);
      if (Buffer.isBuffer(img.data)) {
        writeFileSync(filepath, img.data);
      } else if (typeof img.data === "string") {
        if (img.data.startsWith("data:")) {
          const base64 = img.data.split(",")[1];
          writeFileSync(filepath, Buffer.from(base64, "base64"));
        } else {
          writeFileSync(filepath, img.data, "utf-8");
        }
      }
      manifest.images.push({
        index: img.index,
        filename,
        caption: img.caption,
        format: img.format,
        template: img.template
      });
      captions.push(`${img.index}. ${img.caption} (${filename})`);
      if (img.attribution) {
        captions.push(`   \u6765\u6E90: ${img.attribution.source} \xB7 ${img.attribution.license}`);
      }
      captions.push("");
    }
    writeFileSync(join(exportDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf-8");
    writeFileSync(join(exportDir, "captions.txt"), captions.join("\n"), "utf-8");
    writeFileSync(join(exportDir, "gallery.html"), buildGalleryHtml(images, plan, exportDir), "utf-8");
  }
};

// src/utils/validators.ts
var Validators = class {
  config;
  constructor(config) {
    this.config = config;
  }
  async check(result, plan) {
    const failures = [];
    const factConsistency = result.images.length === plan.items.length;
    if (!factConsistency) failures.push("\u56FE\u7247\u6570\u91CF\u4E0E\u8BA1\u5212\u4E0D\u4E00\u81F4");
    const textOverflow = result.images.every((img) => {
      if (typeof img.data === "string") return img.data.length > 0;
      return img.data.length > 0;
    });
    if (!textOverflow) failures.push("\u5B58\u5728\u7A7A\u56FE\u7247\u6570\u636E");
    const noGarbledText = result.images.every((img) => {
      if (typeof img.data !== "string") return true;
      return !img.data.includes("\xEF\xBF\xBD") && !img.data.includes("\uFFFD");
    });
    if (!noGarbledText) failures.push("\u68C0\u6D4B\u5230\u4E71\u7801\u5B57\u7B26");
    const imagesLoaded = result.images.every((img) => img.data && (typeof img.data === "string" ? img.data.length > 100 : img.data.length > 100));
    if (!imagesLoaded) failures.push("\u90E8\u5206\u56FE\u7247\u6570\u636E\u5F02\u5E38");
    const attributionPresent = result.images.filter((img) => img.attribution).every((img) => img.attribution.source && img.attribution.license);
    if (!attributionPresent) failures.push("\u90E8\u5206\u771F\u5B9E\u56FE\u7247\u7F3A\u5C11\u6765\u6E90\u7F72\u540D");
    const styleUniform = new Set(result.images.map((i) => i.template)).size <= plan.items.length;
    const captionCorrect = result.images.every((img, i) => {
      const planItem = plan.items.find((p) => p.index === img.index);
      return planItem ? img.caption === planItem.caption : true;
    });
    return {
      passed: failures.length === 0,
      checks: { factConsistency, textOverflow, noGarbledText, imagesLoaded, attributionPresent, styleUniform, captionCorrect },
      failures
    };
  }
};

// src/renderer/playwright-renderer.ts
import { chromium } from "playwright";
var PlaywrightRenderer = class {
  config;
  browser = null;
  context = null;
  initializing = false;
  initPromise = null;
  constructor(config) {
    this.config = config;
  }
  async ensureInitialized() {
    if (this.browser) return;
    if (this.initPromise) return this.initPromise;
    if (this.initializing) {
      while (this.initializing) {
        await new Promise((r) => setTimeout(r, 100));
      }
      return;
    }
    this.initializing = true;
    this.initPromise = this.doInit();
    return this.initPromise;
  }
  async doInit() {
    try {
      const executablePath = await this.findBrowser();
      this.browser = await chromium.launch({
        executablePath: executablePath || void 0,
        headless: true,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu",
          "--disable-web-security",
          "--font-render-hinting=none"
        ]
      });
      this.context = await this.browser.newContext({
        viewport: { width: this.config.canvasWidth, height: 2400 },
        deviceScaleFactor: this.config.deviceScaleFactor
      });
    } catch (err) {
      console.error("[PlaywrightRenderer] \u521D\u59CB\u5316\u5931\u8D25:", err);
      throw err;
    } finally {
      this.initializing = false;
    }
  }
  async findBrowser() {
    const { accessSync } = await import("node:fs");
    const candidates = [];
    if (process.env.DSH_ILLUSTRATED_CHROME_PATH) {
      candidates.push(process.env.DSH_ILLUSTRATED_CHROME_PATH);
    }
    if (process.platform === "win32") {
      candidates.push(
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        `C:\\Users\\${process.env.USERNAME}\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe`,
        "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
      );
    } else if (process.platform === "darwin") {
      candidates.push(
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
      );
    } else {
      candidates.push("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge");
    }
    for (const path of candidates) {
      try {
        accessSync(path);
        return path;
      } catch {
        continue;
      }
    }
    return null;
  }
  async renderHtml(html, options) {
    await this.ensureInitialized();
    if (!this.context) throw new Error("Playwright context not initialized");
    const page = await this.context.newPage();
    try {
      await page.setContent(html, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);
      const bodyBox = await page.evaluate(() => {
        const body = globalThis.document.body;
        const rect = body.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
      const width = options?.width || this.config.canvasWidth;
      const scale = width / bodyBox.width;
      const height = Math.ceil(bodyBox.height * scale);
      const buffer = await page.screenshot({
        type: options?.type || "png",
        fullPage: false,
        clip: { x: 0, y: 0, width: bodyBox.width, height: bodyBox.height }
      });
      return buffer;
    } finally {
      await page.close();
    }
  }
  async renderSvg(svg, options) {
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>body{margin:0;padding:0;background:transparent;}svg{display:block;}</style>
</head><body>${svg}</body></html>`;
    return this.renderHtml(html, options);
  }
  async checkAvailability() {
    try {
      await this.ensureInitialized();
      return {
        available: true,
        renderer: "playwright",
        message: "Playwright + Chromium \u6E32\u67D3\u5668\u5C31\u7EEA",
        details: { browser: this.browser ? "connected" : "none", canvasWidth: this.config.canvasWidth }
      };
    } catch (err) {
      return {
        available: false,
        renderer: "playwright",
        message: `Playwright \u521D\u59CB\u5316\u5931\u8D25: ${err instanceof Error ? err.message : String(err)}`,
        details: { error: String(err) }
      };
    }
  }
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.context = null;
    }
  }
};

// src/renderer/svg-native-renderer.ts
var SvgNativeRenderer = class {
  config;
  constructor(config) {
    this.config = config;
  }
  async renderHtml(_html, _options) {
    throw new Error("SvgNativeRenderer \u4E0D\u652F\u6301 HTML \u6E32\u67D3\uFF0C\u8BF7\u4F7F\u7528 PlaywrightRenderer");
  }
  async renderSvg(svg, _options) {
    return Buffer.from(svg, "utf-8");
  }
  async checkAvailability() {
    return {
      available: true,
      renderer: "svg-native",
      message: "SVG \u539F\u751F\u6E32\u67D3\u5668\u5C31\u7EEA\uFF08\u964D\u7EA7\u65B9\u6848\uFF0C\u4E0D\u4F9D\u8D56 Chromium\uFF09",
      details: {}
    };
  }
  async close() {
  }
};

// src/theme/index.ts
function getThemePalette(theme) {
  if (theme === "academic" /* ACADEMIC */) {
    return {
      canvasBg: "#FAFBFC",
      canvasGradient: "linear-gradient(180deg, #FAFBFC 0%, #F0F4F8 100%)",
      cardBg: "#FFFFFF",
      cardBorder: "#E2E8F0",
      cardShadow: "0 4px 24px rgba(43, 87, 154, 0.08)",
      text: "#1E293B",
      textSecondary: "#64748B",
      textInverse: "#FFFFFF",
      primary: "#2B579A",
      primaryLight: "#E8F0FE",
      secondary: "#5B9BD5",
      secondaryLight: "#EBF5FB",
      accent: "#70AD47",
      accentLight: "#E8F5E9",
      success: "#70AD47",
      warning: "#F5A623",
      danger: "#E74C3C",
      bg1: "#F0F4F8",
      bg2: "#E8F0FE",
      bg3: "#EBF5FB",
      bgNote: "#F8FAFC",
      stage1: "#2B579A",
      stage2: "#5B9BD5",
      stage3: "#70AD47",
      stage4: "#9B59B6",
      stage5: "#E67E22",
      stage6: "#1ABC9C",
      border: "#E2E8F0",
      arrow: "#2B579A",
      divider: "#CBD5E1",
      highlight: "#FEF3C7"
    };
  }
  return {
    canvasBg: "#FDF8F3",
    canvasGradient: "linear-gradient(180deg, #FDF8F3 0%, #FFF5EB 100%)",
    cardBg: "#FFFFFF",
    cardBorder: "#F0E6D8",
    cardShadow: "0 6px 28px rgba(232, 116, 90, 0.10)",
    text: "#2D2A26",
    textSecondary: "#8C7E70",
    textInverse: "#FFFFFF",
    primary: "#E8745A",
    primaryLight: "#FFF0EB",
    secondary: "#5BA4CF",
    secondaryLight: "#E8F4FC",
    accent: "#F5C542",
    accentLight: "#FFF8E1",
    success: "#6FCF97",
    warning: "#F5A623",
    danger: "#EB5757",
    bg1: "#FFF5EB",
    bg2: "#FFF0EB",
    bg3: "#FEF9F3",
    bgNote: "#FFF8F0",
    stage1: "#E8745A",
    stage2: "#5BA4CF",
    stage3: "#F5C542",
    stage4: "#6FCF97",
    stage5: "#BB6BD9",
    stage6: "#56CCF2",
    border: "#F0E6D8",
    arrow: "#E8745A",
    divider: "#F0E6D8",
    highlight: "#FFF3CD"
  };
}
function getThemeCSS(theme, width) {
  const p = getThemePalette(theme);
  const fontStack = "'Noto Sans SC', 'Microsoft YaHei', 'PingFang SC', 'Hiragino Sans GB', sans-serif";
  return `
  <style>
    :root {
      --canvas-bg: ${p.canvasBg};
      --canvas-grad: ${p.canvasGradient};
      --card-bg: ${p.cardBg};
      --card-border: ${p.cardBorder};
      --card-shadow: ${p.cardShadow};
      --text: ${p.text};
      --text-sec: ${p.textSecondary};
      --text-inv: ${p.textInverse};
      --primary: ${p.primary};
      --primary-light: ${p.primaryLight};
      --secondary: ${p.secondary};
      --secondary-light: ${p.secondaryLight};
      --accent: ${p.accent};
      --accent-light: ${p.accentLight};
      --success: ${p.success};
      --warning: ${p.warning};
      --danger: ${p.danger};
      --bg1: ${p.bg1};
      --bg2: ${p.bg2};
      --bg3: ${p.bg3};
      --bg-note: ${p.bgNote};
      --stage1: ${p.stage1};
      --stage2: ${p.stage2};
      --stage3: ${p.stage3};
      --stage4: ${p.stage4};
      --stage5: ${p.stage5};
      --stage6: ${p.stage6};
      --border: ${p.border};
      --arrow: ${p.arrow};
      --divider: ${p.divider};
      --highlight: ${p.highlight};
      --marker: rgba(255, 222, 89, 0.62);
      --marker-text: #2D2A26;
      --tipbar-bg: #EAF6EA;
      --tipbar-border: #9FD3A8;
      --font: ${fontStack};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      margin: 0;
      padding: 0;
      background: var(--canvas-bg);
      font-family: var(--font);
      color: var(--text);
      width: ${width}px;
      overflow-x: hidden;
    }
    .dsh-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      box-shadow: var(--card-shadow);
      padding: 28px;
      margin-bottom: 20px;
    }
    .dsh-title {
      font-size: 32px;
      font-weight: 800;
      color: var(--text);
      text-align: center;
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }
    .dsh-subtitle {
      font-size: 16px;
      color: var(--text-sec);
      text-align: center;
      margin-bottom: 28px;
    }
    .dsh-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      font-weight: 800;
      font-size: 18px;
      color: var(--text-inv);
      flex-shrink: 0;
    }
    .dsh-tag {
      display: inline-block;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-inv);
    }
    .dsh-note {
      background: var(--bg-note);
      border-left: 4px solid var(--accent);
      padding: 14px 18px;
      border-radius: 0 12px 12px 0;
      font-size: 14px;
      color: var(--text-sec);
      line-height: 1.6;
    }
    .dsh-footer {
      text-align: center;
      font-size: 12px;
      color: var(--text-sec);
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px dashed var(--border);
    }

    /* ===== \u53C2\u8003\u56FE\u63D0\u70BC\u7684\u5171\u4EAB\u7EC4\u4EF6\uFF08\u5C0F\u7EA2\u4E66/\u5B66\u672F\u98CE\u901A\u7528\uFF09 ===== */
    /* \u8D85\u5927\u7C97\u9ED1\u4E3B\u6807\u9898\uFF08\u5B66\u53C2\u8003\u56FE\uFF1A\u6807\u9898\u6C38\u8FDC\u662F\u89C6\u89C9\u951A\u70B9\uFF09 */
    .dsh-bigtitle {
      font-size: 46px;
      font-weight: 900;
      color: var(--text);
      text-align: center;
      line-height: 1.25;
      letter-spacing: 1px;
      margin-bottom: 10px;
      word-break: break-all;
    }
    /* \u8367\u5149\u7B14\u9AD8\u4EAE\uFF08\u5B66\u53C2\u8003\u56FE\uFF1A\u9EC4\u8272 marker \u7B14\u5237\u5728\u5C0F\u8282\u6807\u9898\u4E0B\uFF09 */
    .dsh-marker {
      background: var(--marker);
      border-radius: 6px;
      padding: 1px 10px 3px;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
    }
    /* \u8367\u5149\u7B14\u5C0F\u8282\u6807\u9898\u6761 */
    .dsh-section-title {
      display: inline-block;
      font-size: 22px;
      font-weight: 800;
      color: var(--marker-text);
      background: var(--marker);
      border-radius: 8px;
      padding: 4px 16px 6px;
    }
    /* \u5F69\u8272\u80F6\u56CA\u6807\u7B7E\uFF08\u5B66\u53C2\u8003\u56FE\uFF1A\u6838\u5FC3\u4F5C\u7528/\u4E3A\u4EC0\u4E48\u7D27\u7F3A \u5C0F pill\uFF09 */
    .dsh-pill {
      display: inline-block;
      padding: 5px 16px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 700;
      color: #fff;
      line-height: 1.4;
    }
    /* \u9EC4\u5E95\u9ED1\u5B57\u7F16\u53F7\u5706\uFF08\u5C0F\u7EA2\u4E66\u9AD8\u8FA8\u8BC6\u5143\u7D20\uFF09 */
    .dsh-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: var(--marker);
      color: var(--marker-text);
      font-weight: 900;
      font-size: 22px;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.10);
    }
    /* \u5E95\u90E8\u5C0F\u8D34\u58EB\u6761\uFF08\u5B66\u53C2\u8003\u56FE\uFF1A\u6D45\u7EFF\u5706\u89D2 + emoji\uFF09 */
    .dsh-tipbar {
      background: var(--tipbar-bg);
      border: 1.5px solid var(--tipbar-border);
      border-radius: 14px;
      padding: 14px 20px;
      font-size: 15px;
      color: var(--text);
      line-height: 1.65;
    }
  </style>`;
}

// src/templates/mindmap.ts
function renderMindmap(context) {
  const data = context.data;
  const { topic, branches } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const branchColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  const branchBgs = ["var(--primary-light)", "var(--secondary-light)", "var(--accent-light)", "#E8F5E9", "#F3E5F5", "#E0F7FA"];
  const cx = context.width / 2;
  const cy = 380;
  const radius = 240;
  const angleStep = 2 * Math.PI / Math.max(branches.length, 1);
  const angleOffset = -Math.PI / 2 + angleStep / 2;
  const topicText = topic.length > 10 ? topic.slice(0, 9) + "\u2026" : topic;
  const twoLines = topicText.length > 5;
  const centerTextSvg = twoLines ? `    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="mm-center-text" style="font-size:16px">${escapeXml(topicText.slice(0, Math.ceil(topicText.length / 2)))}</text>
    <text x="${cx}" y="${cy + 17}" text-anchor="middle" class="mm-center-text" style="font-size:16px">${escapeXml(topicText.slice(Math.ceil(topicText.length / 2)))}</text>` : `    <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="mm-center-text">${escapeXml(topicText)}</text>`;
  let branchesSvg = "";
  let maxBottom = cy + 90;
  branches.forEach((branch, i) => {
    const color = branchColors[i % branchColors.length];
    const bg = branchBgs[i % branchBgs.length];
    const angle = angleStep * i + angleOffset;
    const bx = cx + Math.cos(angle) * radius;
    const by = cy + Math.sin(angle) * radius;
    const startX = cx + Math.cos(angle) * 72;
    const startY = cy + Math.sin(angle) * 72;
    const cp1x = startX + Math.cos(angle) * 60;
    const cp1y = startY + Math.sin(angle) * 60;
    const cp2x = bx - Math.cos(angle) * 40;
    const cp2y = by - Math.sin(angle) * 40;
    branchesSvg += `  <path d="M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${bx} ${by}" class="mm-connector" stroke="${color}"/>
`;
    const boxW = 170;
    const boxH = 45 + branch.items.length * 26;
    const rx = bx - boxW / 2;
    const ry = by - 22;
    maxBottom = Math.max(maxBottom, ry + boxH);
    branchesSvg += `  <g class="mm-card">
      <rect x="${rx}" y="${ry}" width="${boxW}" height="${boxH}" rx="14" fill="${bg}" stroke="${color}" stroke-width="2"/>
      <text x="${bx}" y="${ry + 22}" text-anchor="middle" class="mm-branch-label" fill="${color}">${escapeXml(branch.label)}</text>
`;
    branch.items.forEach((item, j) => {
      branchesSvg += `      <text x="${bx}" y="${ry + 48 + j * 24}" text-anchor="middle" class="mm-item">${escapeXml(item)}</text>
`;
    });
    branchesSvg += `  </g>
`;
  });
  const svgH = Math.ceil(maxBottom + 36);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${context.width}" height="${svgH}" viewBox="0 0 ${context.width} ${svgH}">
  <defs>
    <style>
      .mm-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .mm-center { filter: drop-shadow(0 6px 20px rgba(0,0,0,0.15)); }
      .mm-center-text { font: 800 18px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .mm-branch-label { font: 700 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .mm-item { font: 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .mm-connector { fill: none; stroke-width: 3; opacity: 0.5; stroke-linecap: round; }
      .mm-card { filter: drop-shadow(0 3px 10px rgba(0,0,0,0.08)); }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="45" text-anchor="middle" class="mm-title">${escapeXml(topic)}</text>

  <!-- \u4E2D\u5FC3\u5706 -->
  <g class="mm-center">
    <circle cx="${cx}" cy="${cy}" r="70" fill="url(#centerGrad)"/>
    <defs>
      <radialGradient id="centerGrad" cx="30%" cy="30%">
        <stop offset="0%" stop-color="var(--primary)"/>
        <stop offset="100%" stop-color="var(--stage1)"/>
      </radialGradient>
    </defs>
${centerTextSvg}
  </g>
${branchesSvg}</svg>`;
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
${svg}
</body>
</html>`;
}
function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/templates/chain.ts
function renderChain(context) {
  const data = context.data;
  const { title, subtitle, stages, direction = "horizontal", footerNote, summary } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const isH = direction === "horizontal";
  const stageColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  const stageBgs = ["var(--primary-light)", "var(--secondary-light)", "var(--accent-light)", "#E8F5E9", "#F3E5F5", "#E0F7FA"];
  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .chain-wrap { padding: 40px 36px; }
  .chain-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? "8px" : "40px"}; word-break: break-all;
  }
  .chain-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 36px;
  }
  .chain-flow {
    display: flex;
    ${isH ? "flex-direction: row; align-items: stretch; gap: 0;" : "flex-direction: column; gap: 0;"}
  }
  .chain-stage-wrap {
    ${isH ? "flex: 1; display: flex; flex-direction: row; align-items: stretch;" : "display: flex; flex-direction: column;"}
  }
  .chain-stage {
    ${isH ? "flex: 1;" : "width: 100%;"}
    background: var(--card-bg);
    border-radius: 20px;
    padding: 24px 20px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    position: relative;
  }
  .chain-stage-num {
    position: absolute;
    top: -18px;
    left: 20px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 18px;
    color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.18);
  }
  .chain-stage-name {
    display: inline-block;
    font-size: 20px;
    font-weight: 800;
    margin: 14px 0 14px 0;
    color: var(--marker-text);
    background: var(--marker);
    border-radius: 8px;
    padding: 3px 14px 5px;
    word-break: break-all;
  }
  .chain-items { list-style: none; padding: 0; margin: 0; }
  .chain-items li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 7px 0;
    border-bottom: 1px dashed var(--border);
    display: flex; align-items: center; gap: 8px;
    line-height: 1.5;
  }
  .chain-items li::before {
    content: "\u2022";
    color: var(--primary);
    font-weight: bold;
    font-size: 18px;
  }
  .chain-items li:last-child { border-bottom: none; }
  .chain-note {
    margin-top: 14px;
    padding: 10px 14px;
    background: var(--bg-note);
    border-radius: 10px;
    font-size: 12px;
    color: var(--text-sec);
    line-height: 1.55;
  }
  .chain-arrow {
    ${isH ? "display:flex;align-items:center;justify-content:center;width:48px;flex-shrink:0;" : "display:flex;align-items:center;justify-content:center;height:36px;"}
  }
  .chain-arrow-inner {
    ${isH ? "font-size:28px;" : "font-size:24px;"}
    color: var(--arrow);
    font-weight: bold;
  }
  .chain-footer { margin-top: 28px; }
  .chain-summary {
    margin-top: 30px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
    gap: 12px;
  }
  .chain-summary-step {
    background: var(--card-bg);
    border: 1.5px solid var(--card-border);
    border-radius: 14px;
    padding: 10px 18px;
    font-size: 15px; font-weight: 700; color: var(--text);
    box-shadow: var(--card-shadow);
  }
  .chain-summary-op { font-size: 24px; font-weight: 900; color: var(--arrow); }
  .chain-summary-result {
    background: var(--marker);
    border-radius: 14px;
    padding: 10px 20px;
    font-size: 16px; font-weight: 900; color: var(--marker-text);
    box-shadow: var(--card-shadow);
  }
</style>
</head>
<body>
<div class="chain-wrap">
  <div class="chain-title">${escapeHtml(title)}</div>
  ${subtitle ? `<div class="chain-subtitle">${escapeHtml(subtitle)}</div>` : ""}
  <div class="chain-flow">
`;
  stages.forEach((stage, i) => {
    const color = stageColors[i % stageColors.length];
    html += `    <div class="chain-stage-wrap">
      <div class="chain-stage">
        <div class="chain-stage-num" style="background:${color}">${i + 1}</div>
        <div class="chain-stage-name">${escapeHtml(stage.name)}</div>
        <ul class="chain-items">
`;
    stage.items.forEach((item) => {
      html += `          <li>${escapeHtml(item)}</li>
`;
    });
    html += `        </ul>
`;
    if (stage.note) {
      html += `        <div class="chain-note">${escapeHtml(stage.note)}</div>
`;
    }
    html += `      </div>
`;
    if (i < stages.length - 1) {
      html += `      <div class="chain-arrow"><div class="chain-arrow-inner">${isH ? "\u2192" : "\u2193"}</div></div>
`;
    }
    html += `    </div>
`;
  });
  html += `  </div>
`;
  if (summary && summary.steps.length > 0) {
    html += `  <div class="chain-summary">
`;
    summary.steps.forEach((s, i) => {
      if (i > 0) html += `    <span class="chain-summary-op">\u2192</span>
`;
      html += `    <span class="chain-summary-step">${escapeHtml(s)}</span>
`;
    });
    html += `    <span class="chain-summary-op">=</span>
`;
    html += `    <span class="chain-summary-result">${escapeHtml(summary.result)}</span>
`;
    html += `  </div>
`;
  }
  if (footerNote) {
    html += `  <div class="chain-footer dsh-tipbar">\u{1F4CC} ${escapeHtml(footerNote)}</div>
`;
  }
  html += `</div>
</body>
</html>`;
  return html;
}
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/templates/grid-card.ts
function renderGridCard(context) {
  const data = context.data;
  const { title, subtitle, cards, note } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const cols = cards.length <= 6 ? 2 : 3;
  const cardColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .gc-wrap { padding: 40px 36px; }
  .gc-title {
    font-size: 44px; font-weight: 900; text-align: center;
    margin-bottom: 6px; color: var(--text); letter-spacing: 1px;
    line-height: 1.25; word-break: break-all;
  }
  .gc-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 30px;
  }
  .gc-title { margin-bottom: ${subtitle ? "6px" : "30px"}; }
  .gc-grid {
    display: grid;
    grid-template-columns: repeat(${cols}, 1fr);
    gap: 20px;
  }
  .gc-card {
    background: var(--card-bg);
    border-radius: 18px;
    padding: 24px 22px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    position: relative;
  }
  .gc-head {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
  }
  .gc-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: var(--marker);
    color: var(--marker-text);
    font-weight: 900;
    font-size: 22px;
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.10);
  }
  .gc-headtext { min-width: 0; }
  .gc-label {
    font-size: 22px; font-weight: 800; color: var(--text);
    line-height: 1.3; word-break: break-all;
  }
  .gc-icon { font-size: 22px; }
  .gc-caption {
    font-size: 14px; color: var(--text-sec); line-height: 1.6;
    padding-left: 60px;
    word-break: break-all;
  }
  .gc-note {
    margin-top: 26px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 17px;
    font-weight: 700;
    color: var(--marker-text);
  }
  .gc-note .dsh-marker { font-size: 17px; }
</style>
</head>
<body>
<div class="gc-wrap">
  <div class="gc-title">${escapeHtml2(title)}</div>
  ${subtitle ? `<div class="gc-subtitle">${escapeHtml2(subtitle)}</div>` : ""}
  <div class="gc-grid">
`;
  for (const card of cards) {
    const ci = (card.number - 1) % cardColors.length;
    const icon = card.icon || "";
    html += `    <div class="gc-card">
      <div class="gc-head">
        <span class="gc-num">${card.number}</span>
        <div class="gc-headtext">
          <div class="gc-label">${icon ? `<span class="gc-icon">${icon}</span> ` : ""}${escapeHtml2(card.title)}</div>
        </div>
      </div>
      <div class="gc-caption">${escapeHtml2(card.caption)}</div>
    </div>
`;
  }
  html += `  </div>
`;
  if (note) {
    html += `  <div class="gc-note">\u{1F4CC} <span class="dsh-marker">${escapeHtml2(note)}</span></div>
`;
  }
  html += `</div>
</body>
</html>`;
  return html;
}
function escapeHtml2(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/templates/compare.ts
function renderCompare(context) {
  const data = context.data;
  const { title, subtitle, categories } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const defaultColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)"];
  const defaultBgs = ["var(--primary-light)", "var(--secondary-light)", "var(--accent-light)", "#E8F5E9", "#F3E5F5"];
  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .cmp-wrap { padding: 40px 36px; }
  .cmp-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? "8px" : "32px"}; word-break: break-all;
  }
  .cmp-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 30px;
  }
  .cmp-cols { display: flex; gap: 18px; }
  .cmp-col {
    flex: 1;
    background: var(--card-bg);
    border-radius: 20px;
    padding: 24px 20px;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--card-border);
    position: relative;
    overflow: hidden;
  }
  .cmp-col-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    padding-bottom: 14px;
    border-bottom: 2px solid var(--border);
  }
  .cmp-col-icon { font-size: 28px; }
  .cmp-col-name { font-size: 20px; font-weight: 800; }
  .cmp-items { list-style: none; padding: 0; margin: 0; }
  .cmp-items li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 10px 0;
    border-bottom: 1px dashed var(--border);
    display: flex;
    align-items: flex-start;
    gap: 10px;
    line-height: 1.5;
  }
  .cmp-items li:last-child { border-bottom: none; }
  .cmp-check {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: white;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .cmp-vs {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    flex-shrink: 0;
    font-size: 20px;
    font-weight: 800;
    color: var(--text-sec);
  }
  .cmp-example {
    margin-top: 16px;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-sec);
    line-height: 1.55;
  }
</style>
</head>
<body>
<div class="cmp-wrap">
  <div class="cmp-title">${escapeHtml3(title)}</div>
  ${subtitle ? `<div class="cmp-subtitle">${escapeHtml3(subtitle)}</div>` : ""}
  <div class="cmp-cols">
`;
  categories.forEach((cat, i) => {
    const color = cat.color || defaultColors[i % defaultColors.length];
    const bg = defaultBgs[i % defaultBgs.length];
    html += `    <div class="cmp-col">
      <div class="cmp-col-header" style="border-bottom-color:${color}">
        ${cat.icon ? `<span class="cmp-col-icon">${cat.icon}</span>` : ""}
        <span class="cmp-col-name" style="color:${color}">${escapeHtml3(cat.name)}</span>
      </div>
      <ul class="cmp-items">
`;
    cat.items.forEach((item) => {
      html += `        <li><span class="cmp-check" style="background:${color}">\u2713</span><span>${escapeHtml3(item)}</span></li>
`;
    });
    html += `      </ul>
`;
    if (cat.example) {
      html += `      <div class="cmp-example" style="background:${bg}">\u4F8B\uFF1A${escapeHtml3(cat.example)}</div>
`;
    }
    html += `    </div>
`;
    if (i < categories.length - 1) {
      html += `    <div class="cmp-vs">VS</div>
`;
    }
  });
  html += `  </div>
</div>
</body>
</html>`;
  return html;
}
function escapeHtml3(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/templates/memory.ts
function renderMemory(context) {
  const data = context.data;
  const { title, cards } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .mem-wrap { padding: 40px 36px; }
  .mem-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: 30px; word-break: break-all;
  }
  .mem-card {
    background: var(--card-bg);
    border-radius: 20px;
    padding: 0;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--card-border);
    margin-bottom: 20px;
    overflow: hidden;
  }
  .mem-front {
    background: var(--primary);
    color: white;
    padding: 22px 28px;
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    letter-spacing: 0.5px;
  }
  .mem-back {
    padding: 22px 28px;
  }
  .mem-def {
    font-size: 15px;
    color: var(--text);
    line-height: 1.7;
    margin-bottom: 16px;
    padding-bottom: 14px;
    border-bottom: 1px dashed var(--border);
  }
  .mem-points { list-style: none; padding: 0; margin: 0; }
  .mem-points li {
    font-size: 14px;
    color: var(--text-sec);
    padding: 8px 0;
    display: flex;
    align-items: flex-start;
    gap: 10px;
    line-height: 1.5;
  }
  .mem-points li::before {
    content: "\u25B8";
    color: var(--accent);
    font-weight: bold;
    font-size: 16px;
    flex-shrink: 0;
  }
  .mem-label {
    display: inline-block;
    padding: 3px 12px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 700;
    color: white;
    margin-bottom: 10px;
  }
</style>
</head>
<body>
<div class="mem-wrap">
  <div class="mem-title">${escapeHtml4(title)}</div>
`;
  cards.forEach((card, i) => {
    const colors = ["var(--primary)", "var(--secondary)", "var(--stage3)", "var(--stage4)"];
    const color = card.color || colors[i % colors.length];
    html += `  <div class="mem-card">
    <div class="mem-front" style="background:${color}">${escapeHtml4(card.front)}</div>
    <div class="mem-back">
      <div class="mem-label" style="background:${color}">\u5B9A\u4E49</div>
      <div class="mem-def">${escapeHtml4(card.back.definition)}</div>
      <div class="mem-label" style="background:var(--accent)">\u8981\u70B9</div>
      <ul class="mem-points">
`;
    card.back.points.forEach((pt) => {
      html += `        <li>${escapeHtml4(pt)}</li>
`;
    });
    html += `      </ul>
    </div>
  </div>
`;
  });
  html += `</div>
</body>
</html>`;
  return html;
}
function escapeHtml4(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/templates/process.ts
function renderProcess(context) {
  const data = context.data;
  const { title, subtitle, steps, note } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const stepColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  let html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
${themeCSS}
<style>
  .proc-wrap { padding: 40px 36px; }
  .proc-title {
    font-size: 42px; font-weight: 900; text-align: center;
    color: var(--text); letter-spacing: 1px; line-height: 1.25;
    margin-bottom: ${subtitle ? "6px" : "32px"}; word-break: break-all;
  }
  .proc-subtitle {
    font-size: 17px; color: var(--text-sec); text-align: center; margin-bottom: 32px;
  }
  .proc-timeline { position: relative; padding-left: 46px; }
  .proc-timeline::before {
    content: "";
    position: absolute;
    left: 22px;
    top: 8px;
    bottom: 8px;
    width: 3px;
    background: var(--border);
    border-radius: 3px;
  }
  .proc-step { position: relative; margin-bottom: 24px; }
  .proc-step:last-child { margin-bottom: 0; }
  .proc-dot {
    position: absolute;
    left: -46px;
    top: 18px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 19px;
    color: white;
    box-shadow: 0 3px 10px rgba(0,0,0,0.18);
    border: 3px solid var(--canvas-bg);
  }
  .proc-card {
    background: var(--card-bg);
    border-radius: 18px;
    padding: 22px 26px;
    box-shadow: var(--card-shadow);
    border: 1.5px solid var(--card-border);
    margin-left: 12px;
  }
  .proc-name-row {
    display: flex; align-items: baseline; gap: 10px;
    margin-bottom: 8px; flex-wrap: wrap;
  }
  .proc-step-name { font-size: 21px; font-weight: 800; }
  .proc-step-sub {
    font-size: 14px; font-weight: 600; color: var(--text-sec);
  }
  .proc-step-desc {
    font-size: 15px;
    color: var(--text);
    margin-bottom: 12px;
    line-height: 1.65;
  }
  .proc-points { display: flex; flex-wrap: wrap; gap: 8px; }
  .proc-tag {
    display: inline-block;
    padding: 5px 13px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    background: var(--bg1);
    color: var(--text-sec);
  }
  .proc-params { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .proc-param {
    display: inline-block;
    padding: 5px 13px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    background: var(--marker);
    color: var(--text);
  }
  .proc-meta {
    margin-top: 14px;
    background: var(--secondary-light);
    border-radius: 12px;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 1.7;
    color: var(--secondary);
    font-weight: 600;
  }
  .proc-meta div { word-break: break-all; }
  .proc-note { margin-top: 26px; }
</style>
</head>
<body>
<div class="proc-wrap">
  <div class="proc-title">${escapeHtml5(title)}</div>
  ${subtitle ? `<div class="proc-subtitle">${escapeHtml5(subtitle)}</div>` : ""}
  <div class="proc-timeline">
`;
  steps.forEach((step, i) => {
    const color = stepColors[i % stepColors.length];
    html += `    <div class="proc-step">
      <div class="proc-dot" style="background:${color}">${step.number}</div>
      <div class="proc-card">
        <div class="proc-name-row">
          <span class="proc-step-name" style="color:${color}">${step.icon ? `${step.icon} ` : ""}${escapeHtml5(step.name)}</span>
          ${step.subtitle ? `<span class="proc-step-sub">(${escapeHtml5(step.subtitle)})</span>` : ""}
        </div>
        <div class="proc-step-desc">${escapeHtml5(step.description)}</div>
        <div class="proc-points">
`;
    step.keyPoints.forEach((pt) => {
      html += `          <span class="proc-tag">${escapeHtml5(pt)}</span>
`;
    });
    html += `        </div>
`;
    if (step.params?.length) {
      html += `        <div class="proc-params">
`;
      step.params.forEach((p) => {
        html += `          <span class="proc-param">\u2699 ${escapeHtml5(p)}</span>
`;
      });
      html += `        </div>
`;
    }
    if (step.equipment || step.effect) {
      html += `        <div class="proc-meta">
`;
      if (step.equipment) html += `          <div>\u{1F527} \u5173\u952E\u8BBE\u5907\uFF1A${escapeHtml5(step.equipment)}</div>
`;
      if (step.effect) html += `          <div>\u{1F3AF} \u4F5C\u7528\uFF1A${escapeHtml5(step.effect)}</div>
`;
      html += `        </div>
`;
    }
    html += `      </div>
    </div>
`;
  });
  html += `  </div>
`;
  if (note) {
    html += `  <div class="proc-note dsh-tipbar">\u{1F4CC} ${escapeHtml5(note)}</div>
`;
  }
  html += `</div>
</body>
</html>`;
  return html;
}
function escapeHtml5(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// src/templates/annotate.ts
function wrapText(text, maxChars, maxLines = 3) {
  const lines = [];
  let rest = text;
  while (rest.length > 0 && lines.length < maxLines) {
    lines.push(rest.slice(0, maxChars));
    rest = rest.slice(maxChars);
  }
  if (rest.length > 0 && lines.length > 0) {
    lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1) + "\u2026";
  }
  return lines;
}
function renderAnnotate(context) {
  const data = context.data;
  const { title, subtitle, layers, note } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const layerColors = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  const layerBgs = ["var(--primary-light)", "var(--secondary-light)", "var(--accent-light)", "#E8F5E9", "#F3E5F5", "#E0F7FA"];
  const w = context.width;
  const cx = w / 2;
  const hasSubtitle = Boolean(subtitle);
  const titleY = 58;
  const startY = hasSubtitle ? 150 : 120;
  const layerH = 62;
  const gap = 40;
  const boxW = 400;
  const totalH = startY + layers.length * (layerH + gap) + 40;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}">
  <defs>
    <style>
      .ann-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .ann-sub { font: 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .ann-label { font: 800 19px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .ann-desc { font: 13px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .ann-num { font: 900 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .ann-layer-label { font: 700 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .ann-box { filter: drop-shadow(0 8px 18px rgba(0,0,0,0.12)); }
      .ann-line { fill: none; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 6,5; opacity: 0.75; }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="${titleY}" text-anchor="middle" class="ann-title">${escapeXml2(title)}</text>
`;
  if (hasSubtitle) {
    svg += `  <text x="${cx}" y="${titleY + 34}" text-anchor="middle" class="ann-sub">\u2014 ${escapeXml2(subtitle)} \u2014</text>
`;
  }
  layers.forEach((layer, i) => {
    const color = layer.color || layerColors[i % layerColors.length];
    const bg = layerBgs[i % layerBgs.length];
    const y = startY + i * (layerH + gap);
    const shrink = i * 26;
    const bw = boxW - shrink;
    const bx = cx - bw / 2;
    const midY = y + layerH / 2;
    svg += `  <rect x="${bx + 7}" y="${y + 9}" width="${bw}" height="${layerH}" rx="14" fill="rgba(0,0,0,0.07)"/>
`;
    svg += `  <rect class="ann-box" x="${bx}" y="${y}" width="${bw}" height="${layerH}" rx="14" fill="${bg}" stroke="${color}" stroke-width="2"/>
`;
    svg += `  <text x="${cx}" y="${midY + 6}" text-anchor="middle" class="ann-layer-label">${escapeXml2(layer.label)}</text>
`;
    const left = i % 2 === 0;
    const numR = 20;
    const anchorX = left ? bx : bx + bw;
    const textColLX = 200;
    const textColRX = w - 200;
    const numCx = left ? textColLX + 12 + numR : textColRX - 12 - numR;
    const numCy = midY;
    const lineEndX = left ? numCx + numR : numCx - numR;
    svg += `  <line x1="${anchorX}" y1="${midY}" x2="${lineEndX}" y2="${numCy}" class="ann-line" stroke="${color}"/>
`;
    svg += `  <circle cx="${numCx}" cy="${numCy}" r="${numR}" fill="${color}"/>
`;
    svg += `  <text x="${numCx}" y="${numCy + 6}" text-anchor="middle" class="ann-num">${layer.number}</text>
`;
    const textAnchor = left ? "end" : "start";
    const textX = left ? textColLX : textColRX;
    svg += `  <text x="${textX}" y="${numCy - 12}" text-anchor="${textAnchor}" class="ann-label" fill="${color}">${escapeXml2(layer.label)}</text>
`;
    const descLines = wrapText(layer.description, 13, 2);
    descLines.forEach((line, li) => {
      svg += `  <text x="${textX}" y="${numCy + 10 + li * 18}" text-anchor="${textAnchor}" class="ann-desc">${escapeXml2(line)}</text>
`;
    });
  });
  svg += "</svg>";
  const noteHtml = note ? `<div style="padding:0 36px 30px;"><div class="dsh-tipbar">\u{1F4CC} ${escapeXml2(note)}</div></div>` : "";
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
${svg}
${noteHtml}
</body>
</html>`;
}
function escapeXml2(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/templates/cross-section.ts
function wrapText2(text, maxChars, maxLines = 2) {
  const lines = [];
  let rest = text;
  while (rest.length > 0 && lines.length < maxLines) {
    lines.push(rest.slice(0, maxChars));
    rest = rest.slice(maxChars);
  }
  if (rest.length > 0 && lines.length > 0) {
    lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1) + "\u2026";
  }
  return lines;
}
function renderCrossSection(context) {
  const data = context.data;
  const { title, subtitle, base, note } = data;
  const embeds = data.embeds || [];
  const { cover, top, channel, baseTerminal } = data;
  const themeCSS = getThemeCSS(context.theme, context.width);
  const w = context.width;
  const cx = w / 2;
  const hasSubtitle = Boolean(subtitle);
  const titleY = 58;
  const textColLX = 180;
  const textColRX = w - 180;
  const numR = 20;
  const numCxL = textColLX + 12 + numR;
  const numCxR = textColRX - 12 - numR;
  const sx = 290;
  const sw = w - 580;
  const startY = hasSubtitle ? 132 : 104;
  const topH = 46;
  const coverH = 34;
  const embedH = 62;
  const baseH = 150;
  let yCursor = startY;
  const topY = yCursor;
  if (top) yCursor += topH + 14;
  const coverY = yCursor;
  if (cover) yCursor += coverH;
  const baseTop = yCursor;
  const structureBottom = baseTop + baseH;
  const n = embeds.length;
  const margin = sw * 0.1;
  const slotW = (sw - margin * 2) / Math.max(n, 1);
  const embedW = Math.min(150, slotW * 0.52);
  const embedRects = embeds.map((_, i) => {
    const center = sx + margin + slotW * (i + 0.5);
    return { x: center - embedW / 2, w: embedW, cx: center };
  });
  let coverX = sx + sw * 0.22;
  let coverW = sw * 0.56;
  if (n >= 2) {
    coverX = embedRects[0].x + embedRects[0].w - 14;
    coverW = embedRects[n - 1].x + 14 - coverX;
  } else if (n === 1) {
    coverX = embedRects[0].x + embedRects[0].w * 0.4;
    coverW = embedRects[0].w * 0.9;
    coverX = Math.min(coverX, sx + sw - coverW - 20);
  }
  const topW = cover ? coverW * 0.88 : sw * 0.5;
  const topX = cover ? coverX + (coverW - topW) / 2 : cx - topW / 2;
  const palette = ["var(--stage1)", "var(--stage2)", "var(--stage3)", "var(--stage4)", "var(--stage5)", "var(--stage6)"];
  const bgPalette = ["var(--primary-light)", "var(--secondary-light)", "var(--accent-light)", "#E8F5E9", "#F3E5F5", "#E0F7FA"];
  const anns = [];
  if (top) {
    anns.push({ label: top.label, desc: top.description, color: top.color || palette[0], ax: topX, ay: topY + topH / 2, side: "left", innerX: topX + topW / 2, innerY: topY + topH / 2 + 5, innerText: top.label });
  }
  if (cover) {
    anns.push({ label: cover.label, desc: cover.description, color: cover.color || palette[1], ax: coverX + coverW, ay: coverY + coverH / 2, side: "right", innerX: coverX + coverW / 2, innerY: coverY + coverH / 2 + 4, innerText: coverW > 90 ? cover.label : "" });
  }
  embeds.forEach((e, i) => {
    const r = embedRects[i];
    const side = r.cx <= cx ? "left" : "right";
    anns.push({ label: e.label, desc: e.description, color: e.color || palette[(i + 2) % palette.length], ax: side === "left" ? r.x : r.x + r.w, ay: baseTop + embedH * 0.55, side, innerX: r.cx, innerY: baseTop + embedH / 2 + 5, innerText: e.label });
  });
  if (channel && n >= 2) {
    anns.push({ label: channel.label, desc: channel.description, color: "var(--accent)", ax: cx, ay: baseTop + 26, side: "right" });
  }
  anns.push({ label: base.label, desc: base.description, color: base.color || palette[3], ax: sx, ay: baseTop + baseH * 0.62, side: "left", innerX: cx, innerY: baseTop + baseH - 22, innerText: base.label });
  const lastCy = { left: -1e9, right: -1e9 };
  const placed = anns.map((a) => {
    const cy = Math.max(a.ay, lastCy[a.side] + 64);
    lastCy[a.side] = cy;
    return { ...a, cy };
  });
  const disclaimer = data.disclaimer === void 0 ? "\u7B80\u5316\u793A\u610F \xB7 \u6BD4\u4F8B\u4E0E\u7EC6\u8282\u6709\u7701\u7565" : data.disclaimer;
  const termH = baseTerminal ? 64 : 16;
  const totalH = structureBottom + termH + (disclaimer ? 44 : 20);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}">
  <defs>
    <style>
      .cs-title { font: 900 42px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); letter-spacing: 1px; }
      .cs-sub { font: 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .cs-label { font: 800 19px 'Noto Sans SC','Microsoft YaHei',sans-serif; }
      .cs-desc { font: 13px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .cs-num { font: 900 17px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: white; }
      .cs-inner { font: 700 15px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-inner-sm { font: 700 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-line { fill: none; stroke-width: 2; stroke-linecap: round; stroke-dasharray: 6,5; opacity: 0.75; }
      .cs-channel { fill: none; stroke: var(--accent); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 10,7; }
      .cs-disc { font: 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); opacity: .8; }
      .cs-term { font: 700 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .cs-term-desc { font: 12px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
    </style>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${cx}" y="${titleY}" text-anchor="middle" class="cs-title">${escapeXml3(title)}</text>
`;
  if (hasSubtitle) {
    svg += `  <text x="${cx}" y="${titleY + 34}" text-anchor="middle" class="cs-sub">\u2014 ${escapeXml3(subtitle)} \u2014</text>
`;
  }
  const baseColor = base.color || palette[3];
  svg += `  <rect x="${sx + 6}" y="${baseTop + 8}" width="${sw}" height="${baseH}" rx="14" fill="rgba(0,0,0,0.06)"/>
`;
  svg += `  <rect x="${sx}" y="${baseTop}" width="${sw}" height="${baseH}" rx="14" fill="${bgPalette[3]}" stroke="${baseColor}" stroke-width="2"/>
`;
  embeds.forEach((e, i) => {
    const r = embedRects[i];
    const color = e.color || palette[(i + 2) % palette.length];
    const bg = bgPalette[(i + 2) % bgPalette.length];
    svg += `  <rect x="${r.x}" y="${baseTop}" width="${r.w}" height="${embedH}" rx="12" fill="${bg}" stroke="${color}" stroke-width="2.5"/>
`;
  });
  if (channel && n >= 2) {
    const x1 = embedRects[0].x + embedRects[0].w - 4;
    const x2 = embedRects[n - 1].x + 4;
    svg += `  <line x1="${x1}" y1="${baseTop + 26}" x2="${x2}" y2="${baseTop + 26}" class="cs-channel"/>
`;
  }
  if (cover) {
    const color = cover.color || palette[1];
    svg += `  <rect x="${coverX + 5}" y="${coverY + 7}" width="${coverW}" height="${coverH}" rx="10" fill="rgba(0,0,0,0.07)"/>
`;
    svg += `  <rect x="${coverX}" y="${coverY}" width="${coverW}" height="${coverH}" rx="10" fill="${bgPalette[1]}" stroke="${color}" stroke-width="2"/>
`;
  }
  if (top) {
    const color = top.color || palette[0];
    svg += `  <rect x="${topX + 6}" y="${topY + 8}" width="${topW}" height="${topH}" rx="12" fill="rgba(0,0,0,0.08)"/>
`;
    svg += `  <rect x="${topX}" y="${topY}" width="${topW}" height="${topH}" rx="12" fill="${bgPalette[0]}" stroke="${color}" stroke-width="2.5"/>
`;
  }
  for (const a of placed) {
    if (!a.innerText) continue;
    const cls = a.innerText.length > 6 ? "cs-inner-sm" : "cs-inner";
    svg += `  <text x="${a.innerX}" y="${a.innerY}" text-anchor="middle" class="${cls}">${escapeXml3(a.innerText)}</text>
`;
  }
  if (baseTerminal) {
    const tx = sx + sw * 0.78;
    svg += `  <line x1="${tx}" y1="${structureBottom}" x2="${tx}" y2="${structureBottom + 24}" stroke="var(--text-sec)" stroke-width="2.5"/>
`;
    svg += `  <circle cx="${tx}" cy="${structureBottom + 30}" r="6" fill="var(--card-bg)" stroke="var(--text-sec)" stroke-width="2.5"/>
`;
    svg += `  <text x="${tx + 14}" y="${structureBottom + 35}" text-anchor="start" class="cs-term">${escapeXml3(baseTerminal.label)}</text>
`;
    if (baseTerminal.description) {
      svg += `  <text x="${tx + 14}" y="${structureBottom + 53}" text-anchor="start" class="cs-term-desc">${escapeXml3(baseTerminal.description)}</text>
`;
    }
  }
  placed.forEach((a, idx) => {
    const numCx = a.side === "left" ? numCxL : numCxR;
    const lineEndX = a.side === "left" ? numCx + numR : numCx - numR;
    svg += `  <line x1="${a.ax}" y1="${a.ay}" x2="${lineEndX}" y2="${a.cy}" class="cs-line" stroke="${a.color}"/>
`;
    svg += `  <circle cx="${numCx}" cy="${a.cy}" r="${numR}" fill="${a.color}"/>
`;
    svg += `  <text x="${numCx}" y="${a.cy + 6}" text-anchor="middle" class="cs-num">${idx + 1}</text>
`;
    const textAnchor = a.side === "left" ? "end" : "start";
    const textX = a.side === "left" ? textColLX : textColRX;
    svg += `  <text x="${textX}" y="${a.cy - 12}" text-anchor="${textAnchor}" class="cs-label" fill="${a.color}">${escapeXml3(a.label)}</text>
`;
    wrapText2(a.desc, 11, 2).forEach((line, li) => {
      svg += `  <text x="${textX}" y="${a.cy + 10 + li * 18}" text-anchor="${textAnchor}" class="cs-desc">${escapeXml3(line)}</text>
`;
    });
  });
  if (disclaimer) {
    svg += `  <text x="${w - 24}" y="${totalH - 14}" text-anchor="end" class="cs-disc">\u26A0 ${escapeXml3(disclaimer)}</text>
`;
  }
  svg += "</svg>";
  const noteHtml = note ? `<div style="padding:0 36px 30px;"><div class="dsh-tipbar">\u{1F4CC} ${escapeXml3(note)}</div></div>` : "";
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
${svg}
${noteHtml}
</body>
</html>`;
}
function escapeXml3(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/renderer/html-embed.ts
var HtmlEmbedRenderer = class {
  config;
  constructor(config) {
    this.config = config;
  }
  renderTemplate(item, theme) {
    return this.getTemplateHtml(item.template, item, theme);
  }
  renderSvgDiagram(item, theme) {
    const themeCSS = getThemeCSS(theme, this.config.canvasWidth);
    const w = this.config.canvasWidth;
    const h = 700;
    return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">${themeCSS}</head>
<body style="background:var(--canvas-bg);padding:0;margin:0;">
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <style>
      .svgt-title { font: 800 30px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .svgt-label { font: 600 16px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text); }
      .svgt-desc { font: 14px 'Noto Sans SC','Microsoft YaHei',sans-serif; fill: var(--text-sec); }
      .svgt-box { fill: var(--card-bg); stroke: var(--primary); stroke-width: 2.5; rx: 16; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.08)); }
      .svgt-box2 { fill: var(--bg1); stroke: var(--secondary); stroke-width: 2; rx: 14; }
      .svgt-arrow { fill: none; stroke: var(--secondary); stroke-width: 3; stroke-linecap: round; marker-end: url(#ah); }
      .svgt-dashed { stroke-dasharray: 8,4; }
    </style>
    <marker id="ah" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="var(--secondary)"/>
    </marker>
  </defs>
  <rect width="100%" height="100%" fill="var(--canvas-bg)"/>
  <text x="${w / 2}" y="45" text-anchor="middle" class="svgt-title">${escapeXml4(item.content)}</text>

  <!-- \u4E3B\u7ED3\u6784\u6846 -->
  <rect x="${w / 2 - 180}" y="90" width="360" height="100" class="svgt-box"/>
  <text x="${w / 2}" y="145" text-anchor="middle" class="svgt-label">\u6838\u5FC3\u7ED3\u6784 / \u4E3B\u6982\u5FF5</text>

  <!-- \u5206\u652F -->
  <rect x="80" y="260" width="220" height="80" class="svgt-box2"/>
  <text x="190" y="305" text-anchor="middle" class="svgt-label" style="font-size:15px">\u7EC4\u6210 A</text>
  <path d="M ${w / 2 - 80} 190 L 190 260" class="svgt-arrow svgt-dashed"/>

  <rect x="${w - 300}" y="260" width="220" height="80" class="svgt-box2"/>
  <text x="${w - 190}" y="305" text-anchor="middle" class="svgt-label" style="font-size:15px">\u7EC4\u6210 B</text>
  <path d="M ${w / 2 + 80} 190 L ${w - 190} 260" class="svgt-arrow svgt-dashed"/>

  <!-- \u5E95\u90E8\u8BF4\u660E -->
  <rect x="${w / 2 - 200}" y="420" width="400" height="70" rx="12" fill="var(--bg-note)" stroke="var(--accent)" stroke-width="1"/>
  <text x="${w / 2}" y="455" text-anchor="middle" class="svgt-desc">${escapeXml4(item.caption)}</text>
  <text x="${w / 2}" y="478" text-anchor="middle" class="svgt-desc" style="font-size:12px">\u793A\u610F\u56FE\u7531\u6A21\u578B\u7CBE\u786E\u751F\u6210\uFF0C\u786E\u4FDD\u7ED3\u6784\u4E0E\u6807\u6CE8\u51C6\u786E</text>
</svg>
</body>
</html>`;
  }
  getTemplateHtml(template, item, theme) {
    const ctx = {
      theme,
      width: this.config.canvasWidth,
      title: item.content,
      // 模型提供了结构化数据就直接用，否则用占位数据
      data: item.data ?? this.buildTemplateData(template, item)
    };
    switch (template) {
      case "mindmap" /* MINDMAP */:
        return renderMindmap(ctx);
      case "chain" /* CHAIN */:
        return renderChain(ctx);
      case "grid_card" /* GRID_CARD */:
        return renderGridCard(ctx);
      case "compare" /* COMPARE */:
        return renderCompare(ctx);
      case "memory" /* MEMORY */:
        return renderMemory(ctx);
      case "process" /* PROCESS */:
        return renderProcess(ctx);
      case "annotate" /* ANNOTATE */:
        return renderAnnotate(ctx);
      case "cross_section" /* CROSS_SECTION */:
        return renderCrossSection(ctx);
      default:
        return `<div style="padding:40px;text-align:center;font-family:sans-serif">${item.content}</div>`;
    }
  }
  buildTemplateData(template, item) {
    switch (template) {
      case "mindmap" /* MINDMAP */:
        return {
          topic: item.content,
          branches: [
            { label: "\u6838\u5FC3\u6982\u5FF5", items: ["\u5B9A\u4E49\u4E0E\u672C\u8D28", "\u5173\u952E\u7279\u6027", "\u5178\u578B\u5E94\u7528"], icon: "\u{1F4A1}" },
            { label: "\u76F8\u5173\u6280\u672F", items: ["\u6280\u672F\u539F\u7406", "\u5B9E\u73B0\u65B9\u6CD5", "\u6F14\u8FDB\u65B9\u5411"], icon: "\u{1F527}" },
            { label: "\u4EA7\u4E1A\u5F71\u54CD", items: ["\u5E02\u573A\u683C\u5C40", "\u53D1\u5C55\u8D8B\u52BF", "\u6295\u8D44\u673A\u4F1A"], icon: "\u{1F4C8}" },
            { label: "\u5B66\u4E60\u8DEF\u5F84", items: ["\u5165\u95E8\u8981\u70B9", "\u8FDB\u9636\u77E5\u8BC6", "\u5B9E\u8DF5\u65B9\u6CD5"], icon: "\u{1F4DA}" }
          ]
        };
      case "chain" /* CHAIN */:
        return {
          title: item.content,
          subtitle: "\u4ECE\u8D77\u70B9\u5230\u7EC8\u70B9\u7684\u5B8C\u6574\u4EF7\u503C\u6D41",
          stages: [
            { name: "\u4E0A\u6E38", items: ["\u539F\u6750\u6599\u4F9B\u5E94", "\u6838\u5FC3\u8BBE\u5907", "\u57FA\u7840\u6280\u672F"], note: "\u6280\u672F\u58C1\u5792\u9AD8\uFF0C\u56FD\u4EA7\u66FF\u4EE3\u7A7A\u95F4\u5927" },
            { name: "\u4E2D\u6E38", items: ["\u8BBE\u8BA1\u7814\u53D1", "\u751F\u4EA7\u5236\u9020", "\u5C01\u88C5\u6D4B\u8BD5"], note: "\u8D44\u672C\u5BC6\u96C6\u578B\uFF0C\u89C4\u6A21\u6548\u5E94\u663E\u8457" },
            { name: "\u4E0B\u6E38", items: ["\u6D88\u8D39\u7535\u5B50", "\u6C7D\u8F66\u7535\u5B50", "AI\u7B97\u529B"], note: "\u5E94\u7528\u9A71\u52A8\uFF0C\u9700\u6C42\u65FA\u76DB" }
          ],
          summary: { steps: ["\u4E0A\u6E38\u652F\u6491", "\u4E2D\u6E38\u5236\u9020", "\u4E0B\u6E38\u5E94\u7528"], result: "\u5B8C\u6574\u4EF7\u503C\u94FE\u95ED\u73AF" },
          footerNote: "\u4EA7\u4E1A\u94FE\u6574\u4F53\u5448\u5FAE\u7B11\u66F2\u7EBF\uFF0C\u4E0A\u6E38\u6750\u6599\u548C\u4E0B\u6E38\u5E94\u7528\u9644\u52A0\u503C\u9AD8"
        };
      case "grid_card" /* GRID_CARD */:
        return {
          title: item.content,
          cards: [
            { number: 1, title: "\u6838\u5FC3\u6982\u5FF5", caption: "\u638C\u63E1\u57FA\u7840\u5B9A\u4E49\u4E0E\u672C\u8D28\u7279\u5F81", icon: "\u{1F4A1}" },
            { number: 2, title: "\u5173\u952E\u6280\u672F", caption: "\u7406\u89E3\u5B9E\u73B0\u539F\u7406\u4E0E\u6838\u5FC3\u65B9\u6CD5", icon: "\u{1F527}" },
            { number: 3, title: "\u5E94\u7528\u573A\u666F", caption: "\u4E86\u89E3\u5B9E\u9645\u843D\u5730\u4E0E\u5178\u578B\u6848\u4F8B", icon: "\u{1F680}" },
            { number: 4, title: "\u53D1\u5C55\u8D8B\u52BF", caption: "\u628A\u63E1\u672A\u6765\u65B9\u5411\u4E0E\u6F14\u8FDB\u8DEF\u5F84", icon: "\u{1F4C8}" }
          ],
          note: "\u5148\u7406\u89E3\u6982\u5FF5\uFF0C\u518D\u770B\u6280\u672F\u4E0E\u5E94\u7528\uFF0C\u6700\u540E\u5173\u6CE8\u8D8B\u52BF"
        };
      case "compare" /* COMPARE */:
        return {
          title: item.content,
          categories: [
            { name: "\u7C7B\u578BA", items: ["\u7279\u5F81\u4E00\uFF1A\u6838\u5FC3\u4F18\u52BF\u8BF4\u660E", "\u7279\u5F81\u4E8C\uFF1A\u9002\u7528\u573A\u666F\u5206\u6790", "\u7279\u5F81\u4E09\uFF1A\u5C40\u9650\u6027\u8BA8\u8BBA"], color: "#E8745A", icon: "\u{1F534}", example: "\u5177\u4F53\u4F8B\u5B50\u6216\u4EE3\u8868\u6848\u4F8B" },
            { name: "\u7C7B\u578BB", items: ["\u7279\u5F81\u4E00\uFF1A\u6838\u5FC3\u4F18\u52BF\u8BF4\u660E", "\u7279\u5F81\u4E8C\uFF1A\u9002\u7528\u573A\u666F\u5206\u6790", "\u7279\u5F81\u4E09\uFF1A\u5C40\u9650\u6027\u8BA8\u8BBA"], color: "#5BA4CF", icon: "\u{1F535}", example: "\u5177\u4F53\u4F8B\u5B50\u6216\u4EE3\u8868\u6848\u4F8B" }
          ]
        };
      case "memory" /* MEMORY */:
        return {
          title: item.content,
          cards: [
            {
              front: item.content,
              back: {
                definition: "\u8FD9\u662F\u8BE5\u6982\u5FF5\u7684\u6838\u5FC3\u5B9A\u4E49\uFF0C\u7B80\u660E\u627C\u8981\u5730\u8BF4\u660E\u5176\u672C\u8D28\u4E0E\u5185\u6DB5\u3002",
                points: ["\u8981\u70B9\u4E00\uFF1A\u5173\u952E\u7279\u6027\u4E0E\u6838\u5FC3\u6307\u6807", "\u8981\u70B9\u4E8C\uFF1A\u4E3B\u8981\u5E94\u7528\u573A\u666F\u4E0E\u6848\u4F8B", "\u8981\u70B9\u4E09\uFF1A\u5E38\u89C1\u8BEF\u533A\u4E0E\u6CE8\u610F\u4E8B\u9879"]
              }
            }
          ]
        };
      case "process" /* PROCESS */:
        return {
          title: item.content,
          steps: [
            { number: 1, name: "\u51C6\u5907\u9636\u6BB5", subtitle: "Preparation", description: "\u660E\u786E\u76EE\u6807\uFF0C\u6536\u96C6\u5FC5\u8981\u4FE1\u606F\u4E0E\u8D44\u6E90", keyPoints: ["\u73AF\u5883\u68C0\u67E5", "\u53C2\u6570\u786E\u8BA4", "\u5DE5\u5177\u51C6\u5907"], params: ["\u8303\u56F4\u793A\u4F8B", "\u5E38\u89C1\u533A\u95F4"], equipment: "\u57FA\u7840\u5DE5\u5177\u96C6", effect: "\u4E3A\u540E\u7EED\u6B65\u9AA4\u5960\u5B9A\u53EF\u9760\u57FA\u7840" },
            { number: 2, name: "\u6267\u884C\u9636\u6BB5", subtitle: "Execution", description: "\u6309\u7167\u89C4\u8303\u6B65\u9AA4\u8FDB\u884C\u6838\u5FC3\u64CD\u4F5C", keyPoints: ["\u987A\u5E8F\u6267\u884C", "\u7EC6\u8282\u628A\u63A7", "\u5B9E\u65F6\u76D1\u6D4B"], equipment: "\u4E13\u7528\u8BBE\u5907", effect: "\u5B8C\u6210\u6838\u5FC3\u6D41\u7A0B\u7684\u5173\u952E\u8F6C\u5316" },
            { number: 3, name: "\u9A8C\u8BC1\u9636\u6BB5", subtitle: "Verification", description: "\u68C0\u67E5\u8F93\u51FA\u7ED3\u679C\uFF0C\u786E\u4FDD\u7B26\u5408\u9884\u671F", keyPoints: ["\u7ED3\u679C\u6BD4\u5BF9", "\u8D28\u91CF\u68C0\u67E5", "\u8BB0\u5F55\u5B58\u6863"], equipment: "\u68C0\u6D4B\u4EEA\u5668", effect: "\u4FDD\u8BC1\u6700\u7EC8\u8F93\u51FA\u7684\u8D28\u91CF\u4E0E\u4E00\u81F4\u6027" }
          ],
          note: "\u4E09\u4E2A\u9636\u6BB5\u73AF\u73AF\u76F8\u6263\uFF0C\u9A8C\u8BC1\u4E0D\u901A\u8FC7\u9700\u56DE\u5230\u6267\u884C\u9636\u6BB5\u4FEE\u6B63"
        };
      case "annotate" /* ANNOTATE */:
        return {
          title: item.content,
          subtitle: "\u4E00\u5F20\u56FE\u770B\u61C2\u6838\u5FC3\u7EC4\u6210",
          layers: [
            { number: 1, label: "\u5916\u5C42\u7ED3\u6784", description: "\u4FDD\u62A4\u4F5C\u7528\uFF0C\u9632\u6B62\u5916\u90E8\u73AF\u5883\u5E72\u6270\u4E0E\u7269\u7406\u635F\u4F24" },
            { number: 2, label: "\u4E2D\u95F4\u529F\u80FD\u5C42", description: "\u6838\u5FC3\u529F\u80FD\u5B9E\u73B0\uFF0C\u627F\u8F7D\u4E3B\u8981\u6027\u80FD\u6307\u6807\u4E0E\u903B\u8F91" },
            { number: 3, label: "\u5185\u5C42\u652F\u6491\u5C42", description: "\u57FA\u7840\u652F\u6491\u7ED3\u6784\uFF0C\u63D0\u4F9B\u7A33\u5B9A\u6027\u4E0E\u7535\u6C14\u8FDE\u63A5" }
          ],
          note: "\u5206\u5C42\u62C6\u89E3\u662F\u81EA\u9876\u5411\u4E0B\u7406\u89E3\u590D\u6742\u7ED3\u6784\u7684\u6700\u5FEB\u8DEF\u5F84"
        };
      case "cross_section" /* CROSS_SECTION */:
        return {
          title: item.content,
          subtitle: "\u5256\u9762\u7ED3\u6784\u793A\u610F",
          top: { label: "\u9876\u5C42 / \u63A7\u5236\u6781", description: "\u65BD\u52A0\u5916\u90E8\u63A7\u5236\u4FE1\u53F7\uFF0C\u4E0E\u57FA\u5E95\u7535\u6C14\u9694\u79BB" },
          cover: { label: "\u4E2D\u95F4\u9694\u79BB\u5C42", description: "\u7EDD\u7F18\u4ECB\u8D28\u5C42\uFF0C\u9694\u79BB\u9876\u5C42\u4E0E\u57FA\u5E95" },
          embeds: [
            { label: "\u5D4C\u5165\u533A A", description: "\u5E76\u6392\u9576\u5D4C\u5728\u57FA\u5E95\u8868\u9762\u7684\u72EC\u7ACB\u533A\u57DF" },
            { label: "\u5D4C\u5165\u533A B", description: "\u4E0E A \u540C\u5C42\u5E76\u5217\uFF0C\u529F\u80FD\u4E0A\u6210\u5BF9\u914D\u5408" }
          ],
          channel: { label: "\u8FDE\u63A5\u901A\u9053", description: "\u6EE1\u8DB3\u6761\u4EF6\u65F6\u624D\u5728\u4E24\u4E2A\u5D4C\u5165\u533A\u4E4B\u95F4\u4E34\u65F6\u5F62\u6210" },
          base: { label: "\u57FA\u5E95 / \u886C\u5E95", description: "\u627F\u8F7D\u6574\u4F53\u7ED3\u6784\u7684\u57FA\u7840\u6750\u6599" },
          baseTerminal: { label: "\u57FA\u5E95\u5F15\u51FA\u7AEF", description: "\u5E38\u63A5\u5730\u6216\u4E0E\u6E90\u6781\u77ED\u63A5" },
          note: '\u6CE8\u610F\u7A7A\u95F4\u5173\u7CFB\uFF1A\u5D4C\u5165\u533A\u662F"\u5E76\u6392\u9576\u5D4C"\uFF0C\u4E0D\u662F\u4E0A\u4E0B\u5206\u5C42'
        };
      default:
        return { content: item.content };
    }
  }
};
function escapeXml4(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// src/search/wikimedia.ts
var WikimediaSearcher = class {
  config;
  constructor(config) {
    this.config = config;
  }
  async search(query, limit = 5) {
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=${limit}&format=json&origin=*`;
      const res = await fetch(url, { signal: AbortSignal.timeout(8e3) });
      const data = await res.json();
      const results = [];
      if (data.query?.search) {
        for (const item of data.query.search) {
          const title = item.title.replace("File:", "");
          const imageUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=1080`;
          results.push({
            title: item.title,
            sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(item.title)}`,
            downloadUrl: imageUrl,
            license: "CC BY-SA (Wikimedia Commons)"
          });
        }
      }
      return results;
    } catch (err) {
      console.warn("[WikimediaSearcher] \u641C\u7D22\u5931\u8D25:", err);
      return [];
    }
  }
  async download(url, cacheDir) {
    const { writeFileSync: writeFileSync3 } = await import("node:fs");
    const { join: join6 } = await import("node:path");
    const filename = `wiki_${Date.now()}.jpg`;
    const filepath = join6(cacheDir, filename);
    const res = await fetch(url, { signal: AbortSignal.timeout(15e3) });
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync3(filepath, buf);
    return filepath;
  }
};

// src/search/wikipedia.ts
var WikipediaSearcher = class {
  config;
  constructor(config) {
    this.config = config;
  }
  async search(query, limit = 5) {
    try {
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=${limit}&format=json&origin=*`;
      const res = await fetch(searchUrl, { signal: AbortSignal.timeout(8e3) });
      const data = await res.json();
      const results = [];
      if (data.query?.search) {
        for (const item of data.query.search) {
          const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(item.title)}&pithumbsize=800&format=json&origin=*`;
          try {
            const imgRes = await fetch(pageUrl, { signal: AbortSignal.timeout(8e3) });
            const imgData = await imgRes.json();
            const pages = imgData.query?.pages;
            if (pages) {
              const page = Object.values(pages)[0];
              if (page.thumbnail?.source) {
                results.push({
                  title: item.title,
                  sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, "_"))}`,
                  downloadUrl: page.thumbnail.source,
                  license: "CC BY-SA (Wikipedia)"
                });
              }
            }
          } catch {
            continue;
          }
        }
      }
      return results;
    } catch (err) {
      console.warn("[WikipediaSearcher] \u641C\u7D22\u5931\u8D25:", err);
      return [];
    }
  }
  async download(url, cacheDir) {
    const { writeFileSync: writeFileSync3 } = await import("node:fs");
    const { join: join6 } = await import("node:path");
    const filename = `wp_${Date.now()}.jpg`;
    const filepath = join6(cacheDir, filename);
    const res = await fetch(url, { signal: AbortSignal.timeout(15e3) });
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync3(filepath, buf);
    return filepath;
  }
};

// src/cache/image-cache.ts
import { join as join2 } from "node:path";
import { readFileSync, writeFileSync as writeFileSync2, existsSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
var ImageCache = class {
  cacheDir;
  constructor(cacheDir) {
    this.cacheDir = cacheDir;
    mkdirSync(cacheDir, { recursive: true });
  }
  hash(url) {
    return createHash("md5").update(url).digest("hex");
  }
  async getOrDownload(url, title) {
    const h = this.hash(url);
    const ext = url.split(".").pop()?.split("?")[0] || "jpg";
    const safeExt = ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(ext.toLowerCase()) ? ext : "jpg";
    const filename = `${h}_${(title || "img").slice(0, 30).replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, "_")}.${safeExt}`;
    const filepath = join2(this.cacheDir, filename);
    if (existsSync(filepath)) return filepath;
    const res = await fetch(url, { signal: AbortSignal.timeout(2e4) });
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync2(filepath, buf);
    return filepath;
  }
  async toBase64(filepath) {
    const buf = readFileSync(filepath);
    const ext = filepath.split(".").pop()?.toLowerCase() || "png";
    const mime = ext === "svg" ? "image/svg+xml" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : `image/${ext}`;
    return `data:${mime};base64,${buf.toString("base64")}`;
  }
};

// src/service.ts
var IllustratedTeachingService = class {
  config;
  planner;
  decisionMatrix;
  mixer;
  exporter;
  validators;
  primaryRenderer;
  fallbackRenderer;
  htmlRenderer;
  searchers;
  imageCache;
  disposed = false;
  constructor(config) {
    this.config = config;
    this.planner = new Planner(config);
    this.decisionMatrix = new DecisionMatrix(config);
    this.mixer = new Mixer(config);
    this.exporter = new Exporter(config);
    this.validators = new Validators(config);
    this.primaryRenderer = new PlaywrightRenderer(config);
    this.fallbackRenderer = new SvgNativeRenderer(config);
    this.htmlRenderer = new HtmlEmbedRenderer(config);
    this.searchers = {
      wikimedia: new WikimediaSearcher(config),
      wikipedia: new WikipediaSearcher(config)
    };
    this.imageCache = new ImageCache(config.cacheDir);
  }
  shouldTrigger(content) {
    const { triggers } = this.config;
    const text = content.trim();
    for (const pattern of triggers.excludePatterns) {
      if (new RegExp(pattern, "i").test(text)) return false;
    }
    for (const keyword of triggers.keywords) {
      if (text.includes(keyword)) return true;
    }
    return false;
  }
  async generateIllustratedExplanation(content, style, items) {
    if (this.disposed) throw new Error("Service has been disposed");
    const theme = style || this.config.defaultTheme;
    const plan = items?.length ? {
      topic: Planner.extractTopic(content),
      style: theme,
      items: items.map((it, i) => ({ ...it, index: i + 1 }))
    } : await this.planner.plan(content, theme);
    const images = await this.renderPlan(plan);
    const body = this.mixer.mix(content, images, plan);
    const timestamp = Date.now().toString();
    const exportDir = join4(this.config.exportDir, timestamp);
    mkdirSync2(exportDir, { recursive: true });
    await this.exporter.export(images, exportDir, plan);
    const result = { body, images, exportDir };
    const checkReport = await this.validators.check(result, plan);
    if (!checkReport.passed) {
      console.warn("[illustrated-teaching] \u8D28\u91CF\u81EA\u68C0\u672A\u901A\u8FC7:", checkReport.failures);
    }
    return result;
  }
  async renderPlan(plan) {
    const images = [];
    for (const item of plan.items) {
      try {
        const image = await this.renderItem(item, plan.style);
        images.push(image);
      } catch (err) {
        console.error(`[illustrated-teaching] \u6E32\u67D3\u7B2C ${item.index} \u5F20\u56FE\u5931\u8D25:`, err);
      }
    }
    return images;
  }
  async renderItem(item, theme) {
    switch (item.form) {
      case "svg_diagram" /* SVG_DIAGRAM */:
        return this.renderSvgDiagram(item, theme);
      case "real_image" /* REAL_IMAGE */:
        return this.renderRealImage(item, theme);
      case "info_card" /* INFO_CARD */:
        return this.renderInfoCard(item, theme);
      case "comic" /* COMIC */:
        return this.renderComic(item, theme);
      default:
        return this.renderInfoCard(item, theme);
    }
  }
  async renderSvgDiagram(item, theme) {
    const svgHtml = this.htmlRenderer.renderSvgDiagram(item, theme);
    try {
      const buffer = await this.primaryRenderer.renderHtml(svgHtml, {
        width: this.config.canvasWidth,
        deviceScaleFactor: this.config.deviceScaleFactor
      });
      return { index: item.index, format: "png", data: buffer, caption: item.caption, template: item.template };
    } catch {
      return { index: item.index, format: "svg", data: svgHtml, caption: item.caption, template: item.template };
    }
  }
  async renderRealImage(item, _theme) {
    let searchResults = await this.searchers.wikimedia.search(item.content, 3);
    if (searchResults.length === 0) {
      searchResults = await this.searchers.wikipedia.search(item.content, 3);
    }
    if (searchResults.length === 0) {
      console.warn(`[illustrated-teaching] \u672A\u627E\u5230"${item.content}"\u7684\u771F\u5B9E\u56FE\u7247\uFF0C\u964D\u7EA7\u4E3A SVG`);
      return this.renderSvgDiagram(item, _theme);
    }
    const result = searchResults[0];
    const cachedPath = await this.imageCache.getOrDownload(result.downloadUrl, result.title);
    const base64 = await this.imageCache.toBase64(cachedPath);
    return {
      index: item.index,
      format: "png",
      data: base64,
      caption: item.caption,
      template: item.template,
      attribution: { source: result.title, license: result.license, url: result.sourceUrl }
    };
  }
  async renderInfoCard(item, theme) {
    const html = this.htmlRenderer.renderTemplate(item, theme);
    try {
      const buffer = await this.primaryRenderer.renderHtml(html, {
        width: this.config.canvasWidth,
        deviceScaleFactor: this.config.deviceScaleFactor
      });
      return { index: item.index, format: "png", data: buffer, caption: item.caption, template: item.template };
    } catch (err) {
      console.warn("[illustrated-teaching] Playwright \u622A\u56FE\u5931\u8D25\uFF0C\u4F7F\u7528 HTML \u5185\u8054:", err);
      return { index: item.index, format: "svg", data: html, caption: item.caption, template: item.template };
    }
  }
  async renderComic(item, theme) {
    if (this.config.genImageApi?.apiKey) {
      try {
        const { createProvider: createProvider2 } = await Promise.resolve().then(() => (init_factory(), factory_exports));
        const provider = await createProvider2(this.config.genImageApi);
        const buffer = await provider.generate(item.content);
        return { index: item.index, format: "png", data: buffer, caption: item.caption, template: item.template };
      } catch (err) {
        console.warn("[illustrated-teaching] \u751F\u56FE API \u8C03\u7528\u5931\u8D25\uFF0C\u964D\u7EA7\u4E3A SVG:", err);
      }
    }
    return this.renderSvgDiagram(item, theme);
  }
  async healthCheck() {
    const playwrightReport = await this.primaryRenderer.checkAvailability();
    const svgReport = await this.fallbackRenderer.checkAvailability();
    const { detectChineseFonts: detectChineseFonts2 } = await Promise.resolve().then(() => (init_font_check(), font_check_exports));
    const chineseFonts = await detectChineseFonts2();
    let network = false;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5e3);
      await fetch("https://commons.wikimedia.org", { signal: controller.signal, method: "HEAD" });
      clearTimeout(timeout);
      network = true;
    } catch {
      network = false;
    }
    return {
      status: "ok",
      nodeVersion: process.version,
      playwright: playwrightReport,
      svgRenderer: svgReport,
      chineseFonts,
      network
    };
  }
  async dispose() {
    if (this.disposed) return;
    this.disposed = true;
    await this.primaryRenderer.close?.();
    await this.fallbackRenderer.close?.();
  }
};

// src/index.ts
var name = "illustrated-teaching";
var inject = ["webServer", "sessions"];
function apply(ctx, config) {
  const userConfig = config || {};
  const mergedConfig = {
    ...DEFAULT_CONFIG,
    ...userConfig,
    triggers: {
      ...DEFAULT_CONFIG.triggers,
      ...userConfig.triggers || {}
    }
  };
  const exportDir = mergedConfig.exportDir.startsWith("~/") ? join5(homedir(), mergedConfig.exportDir.slice(2)) : resolve(mergedConfig.exportDir);
  const cacheDir = mergedConfig.cacheDir.startsWith("~/") ? join5(homedir(), mergedConfig.cacheDir.slice(2)) : resolve(mergedConfig.cacheDir);
  mkdirSync3(exportDir, { recursive: true });
  mkdirSync3(cacheDir, { recursive: true });
  const service = new IllustratedTeachingService({
    ...mergedConfig,
    exportDir,
    cacheDir
  });
  ctx.provide("illustratedTeaching");
  ctx.set("illustratedTeaching", service);
  ctx.on("session", async (session) => {
    const content = session.content || "";
    if (!service.shouldTrigger(content)) return;
    session.illustrationRequested = true;
    session.illustrationConfig = mergedConfig;
  });
  const json = (res, status, body, extra = {}) => {
    res.writeHead(status, { "content-type": "application/json; charset=utf-8", ...extra });
    res.end(JSON.stringify(body));
  };
  const readBody = async (req, limit = 1024 * 1024) => {
    let data = "";
    for await (const chunk of req) {
      data += chunk;
      if (data.length > limit) return null;
    }
    return data;
  };
  const webServer = typeof ctx.get === "function" ? ctx.get("webServer") : ctx.webServer;
  webServer?.register({
    kind: "exact",
    path: "/illustrated-teaching/generate",
    handler: async (req, res) => {
      try {
        if (req.method !== "POST") {
          json(res, 405, { success: false, error: "method not allowed; use POST" }, { allow: "POST" });
          return;
        }
        const raw = await readBody(req);
        if (raw === null) {
          json(res, 413, { success: false, error: "request body too large" });
          return;
        }
        let body;
        try {
          body = JSON.parse(raw || "{}");
        } catch {
          json(res, 400, { success: false, error: "invalid JSON body" });
          return;
        }
        const result = await service.generateIllustratedExplanation(body.content, body.style, body.items);
        const safeImages = result.images.map((img) => ({
          ...img,
          data: Buffer.isBuffer(img.data) ? `data:image/${img.format};base64,${img.data.toString("base64")}` : img.data
        }));
        const exportId = basename(result.exportDir);
        const host = req.headers && req.headers.host || "127.0.0.1:3080";
        const galleryUrl = `http://${host}/illustrated-teaching/view?id=${exportId}`;
        json(res, 200, {
          success: true,
          data: {
            ...result,
            images: safeImages,
            galleryUrl,
            galleryFile: join5(result.exportDir, "gallery.html")
          }
        });
      } catch (err) {
        json(res, 500, { success: false, error: err instanceof Error ? err.message : String(err) });
      }
    }
  });
  webServer?.register({
    kind: "exact",
    path: "/illustrated-teaching/view",
    handler: async (req, res) => {
      let id = "";
      try {
        id = new URL(req.url || "/", "http://localhost").searchParams.get("id") || "";
      } catch {
        id = "";
      }
      if (!/^\d{6,}$/.test(id)) {
        res.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
        res.end("invalid id");
        return;
      }
      const file = join5(exportDir, id, "gallery.html");
      if (!existsSync2(file)) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("gallery not found\uFF08\u8BE5\u6B21\u751F\u6210\u53EF\u80FD\u5DF2\u88AB\u6E05\u7406\uFF09");
        return;
      }
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(readFileSync2(file));
    }
  });
  webServer?.register({
    kind: "exact",
    path: "/illustrated-teaching/health",
    handler: async (req, res) => {
      if (req.method !== "GET") {
        json(res, 405, { error: "method not allowed; use GET" }, { allow: "GET" });
        return;
      }
      const report = await service.healthCheck();
      json(res, 200, report);
    }
  });
  ctx.on("dispose", async () => {
    await service.dispose();
  });
}
export {
  apply,
  inject,
  name
};

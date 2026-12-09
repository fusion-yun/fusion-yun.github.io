---
layout: default
title: FyLite —— 轻量级托卡马克物理建模与集成工具集 | FuYun
description: FyLite 是 FuYun（fyo 语义契约）的 Rust 轻量级实现：覆盖 0D 放电设计、1.5D 输运演化、2D 平衡求解与动理学重构（UQ），提供原生 fy CLI、Python 3.14 SDK 与 SpWorkbench 节点库集成。
---

<section class="fy-hero">
  <p class="fy-kicker">FuYun · 浮云聚变集成建模与知识计算</p>
  <img class="fy-hero-logo" src="./fylite/assets/fylite_logo.svg" alt="FyLite — FuYun Tokamak Simulator Lite" width="280" height="58">
  <p class="fy-hero-lead">
    <strong>FyLite</strong> 是面向托卡马克放电设计、1.5D 输运演化、2D 平衡反演与贝叶斯诊断同化（UQ）的轻量级物理建模工具集。以自足的 Rust 计算内核为核心，内置零版权合成装置（<code>generic-d</code> / <code>generic-st</code> / <code>generic-iter</code>），提供原生 <strong><code>fy</code> CLI</strong>、纯标准库 <strong>Python 3.14 SDK</strong> 与可选 <strong><code>SpWorkbench</code></strong> 节点库回环接口。
  </p>
  <div class="fy-actions">
    <a class="fy-btn" href="https://github.com/fusion-yun/fylite/releases">下载 FyLite</a>
    <a class="fy-btn fy-btn-primary" href="./fylite/vv-status.html">Nightly V&amp;V 状态 →</a>
    <a class="fy-btn" href="./fylite/features.html">物理功能与边界</a>
    <a class="fy-btn" href="./fylite/guide/index.html">用户指南</a>
  </div>
  <div class="fy-vv-bar" id="home-vv-bar" role="status" aria-live="polite">
    <span class="fy-vv-badge fy-vv-warn" id="home-vv-badge">LOADING</span>
    <span class="fy-vv-meta" id="home-vv-text">正在获取最近一次离线 V&amp;V 回归状态…</span>
    <span id="home-vv-time"></span>
    <a class="fy-vv-link" href="./fylite/vv-status.html">查看详情 →</a>
  </div>
</section>

## 三种使用入口

<div class="fy-grid">
  <div class="fy-card">
    <h3>原生 <code>fy</code> CLI</h3>
    <p>单一静态可执行文件集成 <code>run</code>、<code>data</code>、<code>list</code>、<code>validate</code>、<code>doctor</code>、<code>serve</code> 六大核心动词与 <code>help</code>，内置合成装置开箱即用，亦支持最小纯引擎（<code>cli_core</code> / <code>cli_static</code>）构建。</p>
  </div>
  <div class="fy-card">
    <h3>Python &gt;= 3.14 SDK</h3>
    <p>纯标准库实现，自动优先调用 PyO3 原生扩展 <code>fylite._native</code>（进程内零拷贝 / JSON-LD），未编译原生模块时透明回退至持久化 <code>fy serve stdio</code> 会话，并支持可选 NumPy / xarray / Matplotlib 导出。</p>
  </div>
  <div class="fy-card">
    <h3><code>SpWorkbench</code> 节点库集成</h3>
    <p>科研工作台可通过可选无头 <code>fy serve</code> 回环 API 发现算子、提交原生执行并读取内置 <code>spo:View</code> 科学视图预设，将 FyLite 节点无缝嵌入 <code>FyO</code> 计算图。</p>
  </div>
</div>

### 快速上手

```bash
# 1. 原生 CLI 自检、预校验与 0D/1.5D 运行（内置 generic-d / generic-st）
fy doctor
fy validate --device generic-d --require-circuit --require-magnetics
fy run 0d-design --device generic-d --ip_a 600000 --t_end_s 0.2
fy run 1.5d-evolve --device generic-st --ip_a 400000 --t_end_s 0.1
```

```python
# 2. Python 3.14 SDK（进程内 _native 优先，自动回退 fy CLI）
import fylite as fy

print("native backend:", fy.has_native_backend())
res = fy.run("0d-design", device="generic-d", ip_a=600_000, t_end_s=0.2)
print(res.run_state, res.ids_names)
print(res.trust_summary())
```

---

## 核心物理与工程能力

<div class="fy-grid">
  <div class="fy-card">
    <h3>0D 设计与 1.5D 输运演化</h3>
    <p>覆盖零维放电工作点与波形设计（<code>0d-design</code>），以及耦合电流扩散、粒子/能量平衡与新经典/准线性湍流封闭的 1.5D 演化（<code>1.5d-evolve</code>）。</p>
  </div>
  <div class="fy-card">
    <h3>2D 平衡求解、重构与 UQ</h3>
    <p>支持 Solov'ev 解析基准、固定与自由边界 Grad–Shafranov 正解，以及面向磁通环/磁探针/POINT/Thomson 的动理学重构与后验误差带输出。</p>
  </div>
  <div class="fy-card">
    <h3>统一数据与 16-COCOS</h3>
    <p>基于共享层 <code>sp-data</code>（Apache-2.0），统一读写 JSON / JSON-LD / EQDSK / HDF5 / NetCDF / Zarr 与只读 MDSplus（<code>mdsip</code>），内置 16-COCOS 坐标约定转换。</p>
  </div>
  <div class="fy-card">
    <h3>外部插件与 DAG 工作流</h3>
    <p>底层文档/工作流引擎与重型物理内核解耦，支持通过 <code>--plugin</code> 挂载外部算子及 <code>shm-worker</code> 共享内存零拷贝紧耦合执行。</p>
  </div>
</div>

---

## 自动化验证体系

FyLite 采用 **五态公开 V&V 门控**（`PASS` / `FAIL` / `OPEN_DEFECT` / `BLOCKED` / `STALE`），每日对公开物理模块、内置工作流预设与目录覆盖率执行离线回归，并将脱敏摘要实时更新至 [**Nightly V&V 状态看板**](./fylite/vv-status.html)。

物理模块依据公开文献和开源实现进行白盒移植，依次开展**模块级参考基准**、**代码间交叉比对**与**装置级算例**校核。

---

## FuYun 生态：fyo 语义契约与两级实现

<p align="center"><img src="./docs/assets/brand/logo.svg" alt="FuYun" width="380"></p>

> 「"神马"都是"浮云"」

**FyLite** 并非孤立工具，而是 **FuYun（浮云）** 生态中 **fyo 语义契约** 的 **Rust 轻量端实现**；同一契约还对应面向超算与云计算的 **FyTok（Python 全功能端）**。两端独立编码、共享同一套基于 IMAS DD v4 与 BFO（ISO/IEC 21838-2）的语义路径，构成天然的跨实现交叉校核与降阶模型标定闭环：

<figure>
  <img src="./figures/fig_architecture.svg" alt="fyo 语义契约与 FyTok 项目的两级实现：全功能端与轻量端 fylite">
  <figcaption><strong>图 1</strong>　fyo 语义契约连接 FyTok 全功能端（Python）与 FyLite 轻量端（Rust 内核、CLI/SDK/工作台），使两级实现能够共享数据语义并开展交叉校核。</figcaption>
</figure>

<figure>
  <img src="./figures/fig_fyo_dd.svg" alt="IMAS DD v4 与 fyo 的对照：左为静态数据结构规范，右为研究过程的形式化语义">
  <figcaption><strong>图 2</strong>　fyo 在结构层一对一映射 IMAS DD v4 的 82 个数据集模式，并在语义层记录研究对象、模态与任务上下文，支撑可追溯的 AI4Sci 工作流。</figcaption>
</figure>

---

## 适用边界与许可

- **验证边界**：离线 Nightly V&V 与内置场景回归仅覆盖内置合成装置与基准算例，不构成对特定实验装置炮次的工程设计认证或全面实验验证；缺失必选数据或依赖时一律按 `BLOCKED` / 显式拒绝处理，不静默降级或掩盖失败。
- **开源与二进制许可**：主机工具链、通用工作流引擎与 Python SDK 源码遵循 **Apache-2.0**；预编译内核二进制制品按对应二进制许可条款分发（见 [LICENSE](./LICENSE) 与 [FyLite 版权与致谢](./fylite/credits.html)）。

---

## In Brief (English)

**FyLite** is the lightweight Rust implementation of the **FuYun (`fyo`)** semantic contract for tokamak integrated modelling — covering 0-D discharge design, 1.5-D transport evolution, 2-D fixed/free-boundary Grad–Shafranov equilibria, and kinetic reconstruction with Bayesian uncertainty quantification (UQ).

- [**Download FyLite**](https://github.com/fusion-yun/fylite/releases) from GitHub Releases.
- **Three entry points**: the standalone `fy` CLI (`run`, `data`, `list`, `validate`, `doctor`, `serve`), a pure-stdlib Python `>=3.14` SDK backed by in-process `fylite._native` (PyO3) with transparent CLI fallback, and an optional headless `fy serve` loopback API for `SpWorkbench` node-library integration.
- **Automated Verification**: public offline physics modules and workflow presets are evaluated daily under the five-state V&V contract (`PASS / FAIL / OPEN_DEFECT / BLOCKED / STALE`) on the [**Nightly V&V Status Dashboard**](./fylite/vv-status.html?lang=en).
- **Capabilities & Licensing**: see [**Capabilities and Limits**](./fylite/features.en.html) and [LICENSE](./LICENSE) for scope disclaimers and per-path licensing terms.

---

<p align="center"><small>Copyright © 2024–2026 中国科学院合肥物质科学研究院等离子体物理研究所（ASIPP）<br>
Institute of Plasma Physics, Chinese Academy of Sciences</small></p>

<script>
(function () {
  var badge = document.getElementById("home-vv-badge");
  var txt = document.getElementById("home-vv-text");
  var tm = document.getElementById("home-vv-time");
  if (!badge || !txt || !tm) return;

  function setBadge(status) {
    badge.className = "fy-vv-badge " + (
      status === "PASS" ? "fy-vv-pass" : (status === "FAIL" ? "fy-vv-fail" : "fy-vv-warn")
    );
    badge.textContent = status;
  }

  fetch("./data/vv-status.json", { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (doc) {
      var ts = Date.parse(doc.updated_at || "");
      var isStale = !isNaN(ts) && (Date.now() - ts > 48 * 3600 * 1000);
      var eff = isStale ? "STALE" : (doc.status || "WARN");
      setBadge(eff);

      var counts = doc.counts || {};
      var cov = doc.coverage || {};
      var mod = cov.module || {};
      var wf = cov.workflow || {};
      var total = (counts.PASS || 0) + (counts.FAIL || 0) + (counts.OPEN_DEFECT || 0) + (counts.BLOCKED || 0) + (counts.STALE || 0);
      txt.textContent =
        "Nightly (" + (doc.tag || "-") + "): " +
        (counts.PASS || 0) + "/" + total + " PASS · " +
        "module " + (mod.registered || 0) + "/" + (mod.expected || 0) + " · " +
        "workflow " + (wf.registered || 0) + "/" + (wf.expected || 0);
      tm.textContent = doc.updated_at ? ("更新于 " + doc.updated_at) : "";
    })
    .catch(function () {
      setBadge("WARN");
      txt.textContent = "Nightly V&V 离线回执暂未加载，可点击右侧查看详情";
    });
})();
</script>

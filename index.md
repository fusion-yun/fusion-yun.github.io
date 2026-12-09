---
layout: home
lang: zh-CN
title: FyLite —— 轻量级托卡马克物理建模与集成工具集 | FuYun
description: FyLite 是面向托卡马克放电设计、输运演化、平衡求解与诊断同化的 Rust 轻量级工具集，提供原生 fy CLI 和 Python 3.14 SDK。
---

<section class="fy-hero">
  <h1 class="fy-hero-title"><img class="fy-hero-logo" src="./fylite/assets/fylite_logo.svg" alt="FyLite" width="280" height="58"></h1>
  <p class="fy-hero-lead">
    <strong>FyLite</strong> 是面向托卡马克放电设计、1.5D 输运演化、2D 平衡反演与贝叶斯诊断同化（UQ）的轻量级物理建模工具集。以自足的 Rust 计算内核为核心，内置零版权合成装置（<code>generic-d</code> / <code>generic-st</code> / <code>generic-iter</code>），提供原生 <strong><code>fy</code> CLI</strong> 和纯标准库 <strong>Python 3.14 SDK</strong>。
  </p>
  <div class="fy-actions">
    <a class="fy-btn" href="https://github.com/fusion-yun/fylite/releases">下载 FyLite</a>
    <a class="fy-btn fy-btn-primary" href="./fylite/vv-status.html?lang=zh">Nightly V&amp;V 状态 →</a>
    <a class="fy-btn" href="./fylite/features.html">物理功能与边界</a>
    <a class="fy-btn" href="./fylite/guide/index.html">用户指南</a>
  </div>
  {% include home-vv.html %}
</section>

## CLI 与 Python SDK

<div class="fy-grid">
  <div class="fy-card">
    <h3>原生 <code>fy</code> CLI</h3>
    <p>单一静态可执行文件集成 <code>run</code>、<code>data</code>、<code>list</code>、<code>validate</code>、<code>doctor</code>、<code>serve</code> 六大核心动词与 <code>help</code>，内置合成装置开箱即用，亦支持最小纯引擎（<code>cli_core</code> / <code>cli_static</code>）构建。</p>
  </div>
  <div class="fy-card">
    <h3>Python &gt;= 3.14 SDK</h3>
    <p>纯标准库实现，自动优先调用 PyO3 原生扩展 <code>fylite._native</code>（进程内零拷贝 / JSON-LD），未编译原生模块时透明回退至持久化 <code>fy serve stdio</code> 会话，并支持可选 NumPy / xarray / Matplotlib 导出。</p>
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

FyLite 采用 **五态公开 V&V 门控**（`PASS` / `FAIL` / `OPEN_DEFECT` / `BLOCKED` / `STALE`），每日对公开物理模块、内置工作流预设与目录覆盖率执行离线回归，并将脱敏摘要实时更新至 [**Nightly V&V 状态看板**](./fylite/vv-status.html?lang=zh)。

物理模块依据公开文献和开源实现进行白盒移植，依次开展**模块级参考基准**、**代码间交叉比对**与**装置级算例**校核。

---

## 适用边界与许可

- **验证边界**：离线 Nightly V&V 与内置场景回归仅覆盖内置合成装置与基准算例，不构成对特定实验装置炮次的工程设计认证或全面实验验证；缺失必选数据或依赖时一律按 `BLOCKED` / 显式拒绝处理，不静默降级或掩盖失败。
- **开源与二进制许可**：主机工具链、通用工作流引擎与 Python SDK 源码遵循 **Apache-2.0**；预编译内核二进制制品按对应二进制许可条款分发（见 [LICENSE](./LICENSE) 与 [FyLite 版权与致谢](./fylite/credits.html)）。

---

<p align="center"><small>版权所有 © 2024–2026 中国科学院合肥物质科学研究院等离子体物理研究所</small></p>

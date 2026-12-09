---
layout: home
lang: en
permalink: /index.en.html
title: FyLite — Lightweight tokamak modelling toolkit | FuYun
description: FyLite is a lightweight Rust toolkit for tokamak discharge design, transport evolution, equilibrium solving and diagnostic assimilation, with a native CLI and Python 3.14 SDK.
---

<section class="fy-hero">
  <h1 class="fy-hero-title"><img class="fy-hero-logo" src="./fylite/assets/fylite_logo.svg" alt="FyLite" width="280" height="58"></h1>
  <p class="fy-hero-lead">
    <strong>FyLite</strong> is a lightweight toolkit for tokamak discharge design, 1.5D transport evolution, 2D equilibrium reconstruction and Bayesian diagnostic assimilation with uncertainty quantification (UQ). It includes a self-contained Rust kernel and built-in synthetic devices (<code>generic-d</code>, <code>generic-st</code> and <code>generic-iter</code>), with a native <strong><code>fy</code> CLI</strong> and a <strong>Python 3.14 SDK</strong> based on the standard library.
  </p>
  <div class="fy-actions">
    <a class="fy-btn" href="https://github.com/fusion-yun/fylite/releases">Download FyLite</a>
    <a class="fy-btn fy-btn-primary" href="./fylite/vv-status.html?lang=en">Nightly V&amp;V status →</a>
    <a class="fy-btn" href="./fylite/features.en.html">Capabilities and limits</a>
    <a class="fy-btn" href="./fylite/guide/index.html" hreflang="zh-CN">User guide (Chinese)</a>
  </div>
  {% include home-vv.html %}
</section>

## CLI and Python SDK

<div class="fy-grid">
  <div class="fy-card">
    <h3>Native <code>fy</code> CLI</h3>
    <p>A single static executable provides <code>run</code>, <code>data</code>, <code>list</code>, <code>validate</code>, <code>doctor</code>, <code>serve</code> and <code>help</code>. It includes ready-to-use synthetic devices and supports minimal engine builds with <code>cli_core</code> or <code>cli_static</code>.</p>
  </div>
  <div class="fy-card">
    <h3>Python 3.14+ SDK</h3>
    <p>The Python SDK uses the standard library and prefers the PyO3 native extension <code>fylite._native</code> for in-process zero-copy access and JSON-LD. When the extension is unavailable, the SDK uses a persistent <code>fy serve stdio</code> session. Optional exports support NumPy, xarray and Matplotlib.</p>
  </div>
</div>

### Quick start

```bash
# Check the CLI, validate a built-in device, and run 0D and 1.5D workflows
fy doctor
fy validate --device generic-d --require-circuit --require-magnetics
fy run 0d-design --device generic-d --ip_a 600000 --t_end_s 0.2
fy run 1.5d-evolve --device generic-st --ip_a 400000 --t_end_s 0.1
```

```python
# Python 3.14 SDK with native backend detection
import fylite as fy

print("native backend:", fy.has_native_backend())
res = fy.run("0d-design", device="generic-d", ip_a=600_000, t_end_s=0.2)
print(res.run_state, res.ids_names)
print(res.trust_summary())
```

---

## Physics and engineering capabilities

<div class="fy-grid">
  <div class="fy-card">
    <h3>0D design and 1.5D transport evolution</h3>
    <p>Design discharge operating points and waveforms with <code>0d-design</code>. Simulate transport with <code>1.5d-evolve</code>, coupling current diffusion and particle and energy balances with neoclassical and quasilinear turbulence closures.</p>
  </div>
  <div class="fy-card">
    <h3>2D equilibrium, reconstruction and UQ</h3>
    <p>Supports Solov'ev analytical benchmarks, fixed- and free-boundary Grad–Shafranov solves, and kinetic reconstruction with posterior uncertainty bands using flux loops, magnetic probes, POINT and Thomson scattering data.</p>
  </div>
  <div class="fy-card">
    <h3>Unified data access and 16 COCOS conventions</h3>
    <p>The shared <code>sp-data</code> layer (Apache-2.0) reads and writes JSON, JSON-LD, EQDSK, HDF5, NetCDF and Zarr, supports read-only MDSplus access via <code>mdsip</code> and converts between 16 COCOS conventions.</p>
  </div>
  <div class="fy-card">
    <h3>External plugins and DAG workflows</h3>
    <p>The document and workflow engine runs independently of the physics kernel. Use <code>--plugin</code> to load external operators and <code>shm-worker</code> for tightly coupled execution with zero-copy shared memory.</p>
  </div>
</div>

---

## Automated verification and validation

FyLite runs daily offline regression checks on public physics modules, built-in workflow presets and catalogue coverage. The [Nightly V&V dashboard](./fylite/vv-status.html?lang=en) publishes the public summary using five statuses: `PASS`, `FAIL`, `OPEN_DEFECT`, `BLOCKED` and `STALE`.

Physics modules are implemented from published literature and open-source code. Validation proceeds through module-level benchmarks, cross-code comparisons and device-level cases.

---

## Validation scope and licensing

- **Validation scope.** Nightly V&V and built-in scenario regressions cover synthetic devices and benchmark cases. Engineering design certification and comprehensive experimental validation for individual shots fall outside this scope. Runs with missing required data or dependencies are marked `BLOCKED` or explicitly rejected.
- **Source and binary licensing.** The host toolchain, general-purpose workflow engine and Python SDK source code use Apache-2.0. Precompiled kernels are distributed under their applicable binary licence terms. See [LICENSE](./LICENSE) and [FyLite credits and notices](./fylite/credits.en.html).

---

<p align="center"><small>Copyright © 2024–2026 Institute of Plasma Physics, Chinese Academy of Sciences</small></p>

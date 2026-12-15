const PROJECTS = [
  {
    id: "P01", featured: true, cat: "ml",
    kicker: "PARAMETER-EFFICIENT FINE-TUNING",
    title: "LoRA Fine-Tune & Eval",
    repo: "lora-finetune-eval",
    desc: "From-scratch PyTorch LoRA (zero peft) handling GPT-2 Conv1D transposes and fused-QKV slicing, evaluated across leak-free compositional splits against 6-shot prompting, BitFit, and full fine-tuning.",
    highlight: "50.2% vs 48.7% full FT · 0.715% params · 65/65 tests",
    metrics: ["50.2% macro EM (r=32)", "6.8 MB vs 937 MB AdamW state", "BitFit ~30x more forgetting", "65/65 pytest passing"],
    tags: ["PyTorch", "Conv1D LoRA", "distilgpt2", "Bootstrap CIs", "Zero peft"]
  },
  {
    id: "P02", featured: true, cat: "systems",
    kicker: "C++17 STORAGE ENGINE",
    title: "LSM-Tree Key-Value Store",
    repo: "lsm-kv-store",
    desc: "Zero-dependency Log-Structured Merge Tree written from the byte layout up — arena skiplist memtable, CRC-32 WAL, prefix-compressed SSTables, Bloom filters, 8 MB LRU block cache, and leveled compaction.",
    highlight: "153.5k puts/s · 42.1x Bloom speedup · 188,904 checks",
    metrics: ["153,550 random puts/sec", "4.55x write amp / 0.94x space amp", "42.1x absent-key Bloom speedup", "188,904 oracle assertions"],
    tags: ["C++17", "Skiplist Arena", "Bloom Filter", "SSTable", "WAL Recovery"]
  },
  {
    id: "P03", featured: true, cat: "ml",
    kicker: "RETRIEVAL EVALUATION HARNESS",
    title: "RAG Evaluation Harness",
    repo: "rag-eval-harness",
    desc: "NumPy-only deterministic RAG evaluator that attributes every failure across a 7-class taxonomy, tracks multi-hop retrieval ceilings, maps abstention safety curves, and mutation-tests groundedness judges.",
    highlight: "70.4% -> 90.4% ceiling · κ 0.809 judge · 85/85 tests",
    metrics: ["70.4% -> 90.4% retrieval ceiling", "Failure flips 66% ret -> 73% reader", "640-config factorial sweep", "85/85 tests passing"],
    tags: ["NumPy", "Hybrid BM25 + RRF", "Multi-Hop", "Fault Injection", "Permutation"]
  },
  {
    id: "P04", featured: true, cat: "systems",
    kicker: "MARKET MICROSTRUCTURE · C++17",
    title: "Mini Order Matching Engine",
    repo: "order-engine",
    desc: "Price-time-priority limit order book in C++17 with fixed-point int64 paise arithmetic, intrusive FIFO queues, a hand-rolled Winsock2/POSIX RFC 6455 WebSocket terminal, and a flat TypedArray browser port.",
    highlight: "5.05M ops/s steady · 12.37M/s burst · p99 1.1 µs",
    metrics: ["5.05M orders/sec steady", "12.37M orders/sec crash burst", "p99 1.1 µs steady / 300 ns crash", "int64 paise fixed-point"],
    tags: ["C++17", "Limit Order Book", "RFC 6455 WS", "Cache Locality"]
  },
  {
    id: "P05", featured: true, cat: "data",
    kicker: "PRODUCTION MLOPS · IMBALANCED ML",
    title: "Fraud Detection MLOps",
    repo: "fraud-detection-MLOps",
    desc: "End-to-end credit card fraud pipeline on 284,807 transactions (0.173% fraud) combining Optuna-tuned XGBoost/LightGBM, MLflow Model Registry, TreeSHAP, FastAPI, and float32-verified browser tree inference.",
    highlight: "0.8802 test PR-AUC · 1.6e-8 browser parity · 13 tests",
    metrics: ["0.8802 held-out PR-AUC", "0.8104 val vs 0.6328 LR baseline", "1.6e-8 float32 JS parity", "329 active XGBoost trees"],
    tags: ["XGBoost", "Optuna", "MLflow", "FastAPI", "SHAP", "Docker"]
  },
  {
    id: "P06", featured: true, cat: "data",
    kicker: "ANALYTICS ENGINEERING · SQL DAG",
    title: "SQL Product Analytics Warehouse",
    repo: "sql-prod-analytics",
    desc: "Zero-dependency 21-model SQLite analytics warehouse with a Kahn topological-sort DAG runner, BLAKE2b-proved incremental loads, SCD Type 2, 0-cent MRR waterfall, SRM-gated A/B test, and index query-plan benchmarks.",
    highlight: "31/31 assertions · 334x index speedup · 612k events",
    metrics: ["21 models rebuilt in 27.5s", "31/31 SQL assertions passing", "334.5x index point-lookup speedup", "A/B +5.60 pp (SRM p=0.66)"],
    tags: ["SQLite", "Kahn DAG", "SCD Type 2", "Incremental ETL", "A/B + SRM"]
  },
  {
    id: "P07", featured: false, cat: "ml",
    kicker: "MULTI-AGENT LLM ROUTING",
    title: "COMPASS — AI Model Recommender",
    repo: "ai-model-recommender",
    desc: "LangGraph multi-agent LLM router combining a GradientBoosting meta-learner with warm-started Bayesian Thompson Sampling and a 3D Quality-Cost-Latency Pareto optimizer, distilled to vanilla JS.",
    highlight: "R² 0.878 · ECE 0.0199 · 5.90x lower shift regret",
    metrics: ["Meta-learner R² 0.878 (98.3% ceiling)", "5.90x lower post-shift regret", "10-bin ECE 0.0199", "30/30 tests passing"],
    tags: ["LangGraph", "Thompson Sampling", "GBDT", "Pareto", "FastAPI"]
  },
  {
    id: "P08", featured: false, cat: "quant",
    kicker: "QUANTITATIVE VALIDATION",
    title: "StatValid Backtester",
    repo: "statvalid-backtester",
    desc: "Causality-safe vectorized backtester paired with circular block bootstrap CIs, Monte Carlo permutation testing, Bailey & Lopez de Prado's Deflated Sharpe Ratio, and warm-up-safe walk-forward validation.",
    highlight: "DSR(188)=0.359 catches 0.98-Sharpe noise · 11 tests",
    metrics: ["188-trial noise Sharpe 0.98 caught by DSR", "46% IS -> OOS walk-forward decay", "1-bar structural execution lag", "11/11 pytest invariants"],
    tags: ["Quant Stats", "Block Bootstrap", "Deflated Sharpe", "Walk-Forward"]
  },
  {
    id: "P09", featured: false, cat: "quant",
    kicker: "CAUSAL INFERENCE · CATE",
    title: "Causal Uplift Modeling",
    repo: "uplift-modelling",
    desc: "From-scratch S-, T-, and X-Learner uplift modeling toolkit estimating individual treatment effects with Qini/AUUC evaluation, sleeping-dog detection, and a distilled depth-5 CART browser engine.",
    highlight: "96.33 Qini (93% oracle) · +105% lift @ 30% budget",
    metrics: ["S-Learner 96.33 Qini (93% oracle)", "+105% lift over random at 30% budget", "Peaks at 90.4% (sleeping dogs)", "Depth-5 CART 2.6 KB JSON"],
    tags: ["Causal ML", "S/T/X-Learner", "Qini / AUUC", "CART Distillation"]
  },
  {
    id: "P10", featured: false, cat: "ml",
    kicker: "MULTIMODAL VECTOR SEARCH",
    title: "Multimodal Image Search",
    repo: "multimodal-search",
    desc: "OpenCLIP ViT-B/32 dual-encoder text, image, and alpha-blended hybrid search + zero-shot classifier backed by FAISS (FlatIP/IVF/HNSW), FastAPI, and in-browser Transformers.js ONNX/WASM.",
    highlight: "<5 ms FAISS FlatIP · Flickr30K R@10 ~0.68 · 18 tests",
    metrics: ["512-d L2-normalized CLIP space", "Sub-5 ms exact cosine search", "8 FastAPI endpoints", "In-browser WASM CLIP"],
    tags: ["OpenCLIP", "FAISS", "FastAPI", "Transformers.js", "WASM"]
  },
  {
    id: "P11", featured: false, cat: "ml",
    kicker: "VOICE HEALTH & LEGAL RAG",
    title: "Agentic AI Chatbots",
    repo: "agentic-ai-chatbots",
    desc: "Two contrasting agentic systems: Jatayu (3.37 ms TF-IDF+LogReg healthcare voice assistant with deterministic triage safety net & local Whisper) and LawGPT (MiniLM + FAISS + MMR legal clause search).",
    highlight: "3.37 ms routing · 100% Recall@3 · 36/36 tests",
    metrics: ["Jatayu 3.37 ms p50 graph latency", "LawGPT 100% Recall@3 + MMR 0.7", "Atomic SQLite booking OCC", "36/36 tests passing"],
    tags: ["LangGraph", "faster-whisper", "MiniLM", "FAISS", "MMR"]
  },
  {
    id: "P12", featured: false, cat: "data",
    kicker: "ASYNC MULTI-AGENT FULL-STACK",
    title: "Stock Research Engine",
    repo: "stock-research-engine",
    desc: "FastAPI asyncio/WebSocket orchestrator running concurrent news & technicals agents via asyncio.gather with lexicon sentiment, supervisor weighted fusion, and a React 19 + TypeScript live dashboard.",
    highlight: "4 agents · 9 WS frames/run · 0 tsc errors",
    metrics: ["Concurrent yfinance I/O fan-out", "9 typed WebSocket frames/run", "55/30/15 supervisor fusion", "React 19 + TypeScript"],
    tags: ["FastAPI", "asyncio", "WebSockets", "React 19", "TypeScript"]
  },
  {
    id: "P13", featured: false, cat: "ml",
    kicker: "NLP FEATURE STACKING",
    title: "Tweet Sentiment Classifier",
    repo: "tweet-sentiment-analysis",
    desc: "Four-stage Sentiment140 benchmark fusing 45,389 sparse word+char TF-IDF n-grams, 384-d MiniLM embeddings, and VADER polarity, plus a 2.25 MB zero-server JavaScript inference engine.",
    highlight: "0.8119 F1 stacked · 0.8065 JS lite · 2.85 pp gap",
    metrics: ["0.8119 test F1 (45,389 dims)", "2.85 pp train-test gap", "0.8065 F1 in 2.25 MB JS demo", "UTF-16 safe emoji lexicon"],
    tags: ["TF-IDF", "MiniLM", "VADER", "Scikit-Learn", "Streamlit"]
  },
  {
    id: "P14", featured: false, cat: "systems",
    kicker: "STREAMING DSA · C++17",
    title: "Real-Time Analytics Dashboard",
    repo: "analytics-dashboard",
    desc: "3,600-second circular Segment Tree over associative sum/min/max/count monoids in ~450 KiB contiguous C++17 memory, served over a raw POSIX TCP HTTP server to a React Recharts UI.",
    highlight: "<=48 nodes/query · ~75x fewer reads · 450 KiB RAM",
    metrics: ["O(log n) arbitrary window queries", "<=13 node updates / <=48 queries", "450 KiB L2/L3 cache resident", "Raw POSIX TCP sockets"],
    tags: ["C++17", "Segment Tree", "POSIX Sockets", "React"]
  },
  {
    id: "P15", featured: false, cat: "data",
    kicker: "TWO-STAGE RECSYS FUNNEL",
    title: "CineAI Recommender",
    repo: "cineai",
    desc: "Two-stage content recommendation architecture pairing 20-component TruncatedSVD sparse candidate retrieval with a 17-feature LightGBM pointwise ranker exported for zero-backend browsing.",
    highlight: "88.8% SVD variance · Top-40 -> Top-20 funnel",
    metrics: ["20-comp TruncatedSVD (88.8% var)", "17-feature LightGBM ranker", "3:1 negative sampling", "78.6 KB static catalog"],
    tags: ["TruncatedSVD", "LightGBM", "RecSys", "Python"]
  }
];

const SKILLS = [
  {
    name: "PyTorch & LoRA / PEFT",
    summary: "Implemented Low-Rank Adaptation from scratch in pure PyTorch without peft — handling GPT-2's transposed Conv1D layout, fused-QKV slicing, completion-masked SFT loss, and lossless weight merging.",
    repos: ["lora-finetune-eval", "multimodal-search"]
  },
  {
    name: "C++17 Systems & Low-Latency",
    summary: "Built zero-dependency C++17 engines from byte layouts up: an LSM-Tree KV store (arena skiplist, CRC WAL, SSTables, Bloom filters, compaction) and a 5.05M ops/s Limit Order Book with hand-rolled RFC 6455 WebSockets.",
    repos: ["lsm-kv-store", "order-engine", "analytics-dashboard"]
  },
  {
    name: "RAG, IR & Evaluation",
    summary: "Designed stage-attributed RAG evaluation decomposing failures across retrieval ceilings, unanswerable hallucination curves, Hybrid BM25 + RRF, MMR diversity re-ranking, and mutation-tested judges.",
    repos: ["rag-eval-harness", "agentic-ai-chatbots", "multimodal-search"]
  },
  {
    name: "XGBoost, LightGBM & MLOps",
    summary: "Productionized severely imbalanced fraud detection (0.173% prevalence) with Optuna TPE HPO, MLflow tracking & registry, TreeSHAP explanations, FastAPI serving, Evidently drift monitoring, and verified browser tree compilation.",
    repos: ["fraud-detection-MLOps", "ai-model-recommender", "cineai"]
  },
  {
    name: "SQL & Analytics Engineering",
    summary: "Architected a zero-dependency 21-model SQL warehouse with a Kahn topological DAG runner, BLAKE2b-proved incremental loads, SCD Type 2 point-in-time joins, MRR waterfalls, SRM-gated A/B testing, and B-tree index profiling.",
    repos: ["sql-prod-analytics"]
  },
  {
    name: "Quant & Statistical Validation",
    summary: "Applied circular block bootstrap CIs, Monte Carlo permutation tests, Bailey & Lopez de Prado's Deflated Sharpe Ratio, paired bootstrap significance, and walk-forward validation to expose backtest overfitting.",
    repos: ["statvalid-backtester", "lora-finetune-eval", "rag-eval-harness"]
  },
  {
    name: "Causal Inference & Bandits",
    summary: "Built S-, T-, and X-Learner CATE uplift estimators evaluated with Qini/AUUC and sleeping-dog curves, plus warm-started Bayesian Thompson Sampling bandits adapting to non-stationary LLM provider regressions.",
    repos: ["uplift-modelling", "ai-model-recommender"]
  },
  {
    name: "FastAPI, Async & WebSockets",
    summary: "Built typed Pydantic v2 REST/WebSocket backends with lifespan singletons, asyncio.gather concurrent I/O fan-out, real-time progress streaming, and Docker containerization.",
    repos: ["fraud-detection-MLOps", "multimodal-search", "stock-research-engine", "agentic-ai-chatbots"]
  },
  {
    name: "Vector Search, CLIP & WASM",
    summary: "Engineered OpenCLIP ViT-B/32 + FAISS exact/ANN multimodal retrieval and shipped client-side ML inference in WebAssembly via Transformers.js ONNX alongside distilled vanilla-JS inference engines.",
    repos: ["multimodal-search", "agentic-ai-chatbots", "tweet-sentiment-analysis"]
  },
  {
    name: "React, TypeScript & Live UIs",
    summary: "Every single one of my 15 repositories ships a live zero-backend browser demo on GitHub Pages — spanning React 19/TypeScript dashboards, SVG storage visualizers, and real-time matching terminals.",
    repos: ["stock-research-engine", "lsm-kv-store", "order-engine", "analytics-dashboard"]
  }
];

/* ========== 1. SUBTLE PARAMETRIC CURVES CANVAS (OBSIDIAN EDITORIAL MOOD) ========== */
(function initCurves() {
  const canvas = document.getElementById("bg-curves");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, t = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // Soft radial vignette light in top-center
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.18, 20, w * 0.5, h * 0.35, Math.max(w, h) * 0.65);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.045)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 5 delicate slow-moving architectural curves
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      const baseY = h * (0.2 + i * 0.16);
      const amp = 45 + i * 16;
      const freq = 0.0014 + i * 0.00025;
      const phase = t * (0.004 + i * 0.0008) + i * 1.4;
      for (let x = 0; x <= w; x += 24) {
        const y = baseY + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 0.6 - phase * 0.7) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.045 - i * 0.005})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    t += 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ========== 2. HERO TYPEWRITER ========== */
(function initTypewriter() {
  const el = document.getElementById("hero-typed");
  const phrases = [
    "B.Tech Undergraduate · IIT Bombay (2023–2027)",
    "ML Systems · From-Scratch PyTorch LoRA & RAG Eval",
    "Low-Latency C++17 · LSM-Tree Storage & Limit Order Book",
    "Quant & Causal ML · Deflated Sharpe & Uplift Modeling"
  ];
  let pi = 0, ci = 0, del = false;
  function tick() {
    const s = phrases[pi];
    if (!del) {
      ci++;
      el.textContent = s.slice(0, ci);
      if (ci === s.length) { del = true; setTimeout(tick, 2000); return; }
      setTimeout(tick, 34);
    } else {
      ci--;
      el.textContent = s.slice(0, ci);
      if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 320); return; }
      setTimeout(tick, 18);
    }
  }
  tick();
})();

/* ========== 3. INTERACTIVE "TAP A SKILL" DRAWER ========== */
const skillBox = document.getElementById("skill-pills");
const drawer = document.getElementById("skill-drawer");
const sdTitle = document.getElementById("sd-title");
const sdSummary = document.getElementById("sd-summary");
const sdProjects = document.getElementById("sd-projects");
let activeSkill = null;

SKILLS.forEach((sk, idx) => {
  const btn = document.createElement("button");
  btn.className = "skill-pill";
  btn.textContent = sk.name;
  btn.addEventListener("click", () => {
    const allBtns = skillBox.querySelectorAll(".skill-pill");
    if (activeSkill === idx) {
      activeSkill = null;
      allBtns.forEach((b) => b.classList.remove("active"));
      drawer.classList.add("hidden");
      return;
    }
    activeSkill = idx;
    allBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
    sdTitle.textContent = sk.name;
    sdSummary.textContent = sk.summary;
    const matched = sk.repos.map((r) => PROJECTS.find((p) => p.repo === r)).filter(Boolean);
    sdProjects.innerHTML = matched
      .map(
        (p) => `
      <div class="sd-proj-item">
        <strong>${p.title}</strong>
        <span>${p.highlight}</span>
        <a href="https://yashit2005.github.io/${p.repo}/" target="_blank" rel="noopener">Live demo &rarr;</a>
        <a href="https://github.com/Yashit2005/${p.repo}" target="_blank" rel="noopener">GitHub &rarr;</a>
      </div>`
      )
      .join("");
    drawer.classList.remove("hidden");
  });
  skillBox.appendChild(btn);
});

document.getElementById("sd-close").addEventListener("click", () => {
  activeSkill = null;
  skillBox.querySelectorAll(".skill-pill").forEach((b) => b.classList.remove("active"));
  drawer.classList.add("hidden");
});

/* ========== 4. PROJECTS GRID + PREVIEW MODAL ========== */
const grid = document.getElementById("projects-grid");
const tabs = document.querySelectorAll(".f-tab");

function renderProjects(filter) {
  let list = PROJECTS;
  if (filter === "featured") list = PROJECTS.filter((p) => p.featured);
  else if (filter !== "all") list = PROJECTS.filter((p) => p.cat === filter);

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="p-card">
      <div>
        <div class="p-thumb" data-repo="${p.repo}" title="Click to inspect ${p.title}">
          <img src="assets/previews/${p.repo}.jpg" alt="${p.title} live demo preview" loading="lazy" />
          <span class="p-thumb-badge">Inspect &#x2922;</span>
        </div>
        <div class="card-kicker">${p.kicker}</div>
        <h3>${p.title}</h3>
        <p class="p-desc">${p.desc}</p>
        <div class="p-highlight">${p.highlight}</div>
        <div class="card-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
      <div class="p-footer">
        <a class="p-link" href="https://yashit2005.github.io/${p.repo}/" target="_blank" rel="noopener">Live demo &rarr;</a>
        <a class="p-link muted-link" href="https://github.com/Yashit2005/${p.repo}" target="_blank" rel="noopener">GitHub &rarr;</a>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".p-thumb").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.repo));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderProjects(tab.dataset.filter);
  });
});

renderProjects("featured");

/* Modal */
const modal = document.getElementById("modal");
function openModal(repo) {
  const p = PROJECTS.find((x) => x.repo === repo);
  if (!p) return;
  document.getElementById("modal-img").src = `assets/previews/${p.repo}.jpg`;
  document.getElementById("modal-img").alt = `${p.title} preview`;
  document.getElementById("modal-kicker").textContent = `${p.id} · ${p.kicker}`;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-metrics").innerHTML = p.metrics.map((m) => `<span>${m}</span>`).join("");
  document.getElementById("modal-tags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
  document.getElementById("modal-demo").href = `https://yashit2005.github.io/${p.repo}/`;
  document.getElementById("modal-repo").href = `https://github.com/Yashit2005/${p.repo}`;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}
document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ========== 5. SCROLL REVEAL ========== */
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

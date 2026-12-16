const PROJECTS = [
  {
    id: "P01", featured: true, cat: "ml",
    kicker: "PARAMETER-EFFICIENT FINE-TUNING",
    title: "LoRA Fine-Tune & Eval",
    repo: "lora-finetune-eval",
    desc: "Pure-PyTorch LoRA (zero peft) handling GPT-2 Conv1D transposes and fused-QKV slicing, benchmarked on leak-free compositional splits against 6-shot prompting, BitFit, and full fine-tuning.",
    highlight: "50.2% vs 48.7% full FT · 0.715% params · 65/65 tests",
    metrics: ["50.2% macro EM (r=32)", "6.8 MB vs 937 MB AdamW state", "BitFit ~30x more forgetting", "65/65 pytest passing"],
    tags: ["PyTorch", "Conv1D LoRA", "distilgpt2", "Bootstrap CIs"]
  },
  {
    id: "P02", featured: true, cat: "systems",
    kicker: "C++17 STORAGE ENGINE",
    title: "LSM-Tree Key-Value Store",
    repo: "lsm-kv-store",
    desc: "Zero-dependency Log-Structured Merge Tree written from the byte layout up — arena skiplist memtable, CRC-32 WAL, prefix-compressed SSTables, Bloom filters, LRU block cache, and leveled compaction.",
    highlight: "153.5k puts/s · 42.1x Bloom speedup · 188,904 checks",
    metrics: ["153,550 random puts/sec", "4.55x write amp / 0.94x space amp", "42.1x absent-key Bloom speedup", "188,904 oracle assertions"],
    tags: ["C++17", "Skiplist Arena", "Bloom Filter", "SSTable"]
  },
  {
    id: "P03", featured: true, cat: "ml",
    kicker: "RETRIEVAL EVALUATION HARNESS",
    title: "RAG Evaluation Harness",
    repo: "rag-eval-harness",
    desc: "NumPy-only deterministic RAG evaluator attributing every error across 7 outcome classes, measuring multi-hop retrieval ceilings, abstention safety curves, and mutation-tested faithfulness judges.",
    highlight: "70.4% → 90.4% ceiling · κ 0.809 judge · 85/85 tests",
    metrics: ["70.4% -> 90.4% retrieval ceiling", "Failure flips 66% ret -> 73% reader", "640-config factorial sweep", "85/85 tests passing"],
    tags: ["NumPy", "Hybrid BM25 + RRF", "Multi-Hop", "Fault Injection"]
  },
  {
    id: "P04", featured: true, cat: "systems",
    kicker: "MARKET MICROSTRUCTURE · C++17",
    title: "Mini Order Matching Engine",
    repo: "order-engine",
    desc: "Price-time-priority Limit Order Book in C++17 with fixed-point int64 paise arithmetic, intrusive FIFO queues, hand-rolled Winsock2/POSIX RFC 6455 WebSocket terminal, and flat TypedArray browser engine.",
    highlight: "5.05M ops/s steady · 12.37M/s burst · p99 1.1 µs",
    metrics: ["5.05M orders/sec steady", "12.37M orders/sec crash burst", "p99 1.1 µs steady / 300 ns crash", "int64 paise fixed-point"],
    tags: ["C++17", "Limit Order Book", "RFC 6455 WS", "Cache Locality"]
  },
  {
    id: "P05", featured: true, cat: "data",
    kicker: "PRODUCTION MLOPS · IMBALANCED ML",
    title: "Fraud Detection MLOps",
    repo: "fraud-detection-MLOps",
    desc: "End-to-end credit card fraud pipeline on 284,807 transactions (0.173% fraud) combining Optuna-tuned XGBoost/LightGBM, MLflow registry, TreeSHAP, FastAPI, and float32-verified browser inference.",
    highlight: "0.8802 test PR-AUC · 1.6e-8 browser parity · 13 tests",
    metrics: ["0.8802 held-out PR-AUC", "0.8104 val vs 0.6328 LR baseline", "1.6e-8 float32 JS parity", "329 active XGBoost trees"],
    tags: ["XGBoost", "Optuna", "MLflow", "FastAPI", "SHAP"]
  },
  {
    id: "P06", featured: true, cat: "data",
    kicker: "ANALYTICS ENGINEERING · SQL DAG",
    title: "SQL Product Analytics Warehouse",
    repo: "sql-prod-analytics",
    desc: "Zero-dependency 21-model SQLite warehouse with a Kahn topological DAG runner, BLAKE2b-proved incrementals, SCD Type 2, 0-cent MRR waterfall, SRM-gated A/B readout, and index query-plan benchmarks.",
    highlight: "31/31 assertions · 334x index speedup · 612k events",
    metrics: ["21 models rebuilt in 27.5s", "31/31 SQL assertions passing", "334.5x index point-lookup speedup", "A/B +5.60 pp (SRM p=0.66)"],
    tags: ["SQLite", "Kahn DAG", "SCD Type 2", "A/B + SRM"]
  },
  {
    id: "P07", featured: false, cat: "ml",
    kicker: "MULTI-AGENT LLM ROUTING",
    title: "COMPASS — AI Model Recommender",
    repo: "ai-model-recommender",
    desc: "LangGraph multi-agent LLM router combining a GradientBoosting meta-learner with warm-started Bayesian Thompson Sampling and a 3D Quality-Cost-Latency Pareto optimizer, distilled to vanilla JS.",
    highlight: "R² 0.878 · ECE 0.0199 · 5.90x lower shift regret",
    metrics: ["Meta-learner R² 0.878 (98.3% ceiling)", "5.90x lower post-shift regret", "10-bin ECE 0.0199", "30/30 tests passing"],
    tags: ["LangGraph", "Thompson Sampling", "GBDT", "Pareto"]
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
    tags: ["Causal ML", "S/T/X-Learner", "Qini / AUUC", "CART"]
  },
  {
    id: "P10", featured: false, cat: "ml",
    kicker: "MULTIMODAL VECTOR SEARCH",
    title: "Multimodal Image Search",
    repo: "multimodal-search",
    desc: "OpenCLIP ViT-B/32 dual-encoder text, image, and alpha-blended hybrid search + zero-shot classifier backed by FAISS (FlatIP/IVF/HNSW), FastAPI, and in-browser Transformers.js ONNX/WASM.",
    highlight: "<5 ms FAISS FlatIP · Flickr30K R@10 ~0.68 · 18 tests",
    metrics: ["512-d L2-normalized CLIP space", "Sub-5 ms exact cosine search", "8 FastAPI endpoints", "In-browser WASM CLIP"],
    tags: ["OpenCLIP", "FAISS", "FastAPI", "Transformers.js"]
  },
  {
    id: "P11", featured: false, cat: "ml",
    kicker: "VOICE HEALTH & LEGAL RAG",
    title: "Agentic AI Chatbots",
    repo: "agentic-ai-chatbots",
    desc: "Two contrasting agentic systems: Jatayu (3.37 ms TF-IDF+LogReg healthcare voice assistant with deterministic triage safety net & local Whisper) and LawGPT (MiniLM + FAISS + MMR legal clause search).",
    highlight: "3.37 ms routing · 100% Recall@3 · 36/36 tests",
    metrics: ["Jatayu 3.37 ms p50 graph latency", "LawGPT 100% Recall@3 + MMR 0.7", "Atomic SQLite booking OCC", "36/36 tests passing"],
    tags: ["LangGraph", "faster-whisper", "MiniLM", "FAISS"]
  },
  {
    id: "P12", featured: false, cat: "data",
    kicker: "ASYNC MULTI-AGENT FULL-STACK",
    title: "Stock Research Engine",
    repo: "stock-research-engine",
    desc: "FastAPI asyncio/WebSocket orchestrator running concurrent news & technicals agents via asyncio.gather with lexicon sentiment, supervisor weighted fusion, and a React 19 + TypeScript live dashboard.",
    highlight: "4 agents · 9 WS frames/run · 0 tsc errors",
    metrics: ["Concurrent yfinance I/O fan-out", "9 typed WebSocket frames/run", "55/30/15 supervisor fusion", "React 19 + TypeScript"],
    tags: ["FastAPI", "asyncio", "WebSockets", "React 19"]
  },
  {
    id: "P13", featured: false, cat: "ml",
    kicker: "NLP FEATURE STACKING",
    title: "Tweet Sentiment Classifier",
    repo: "tweet-sentiment-analysis",
    desc: "Four-stage Sentiment140 benchmark fusing 45,389 sparse word+char TF-IDF n-grams, 384-d MiniLM embeddings, and VADER polarity, plus a 2.25 MB zero-server JavaScript inference engine.",
    highlight: "0.8119 F1 stacked · 0.8065 JS lite · 2.85 pp gap",
    metrics: ["0.8119 test F1 (45,389 dims)", "2.85 pp train-test gap", "0.8065 F1 in 2.25 MB JS demo", "UTF-16 safe emoji lexicon"],
    tags: ["TF-IDF", "MiniLM", "VADER", "Scikit-Learn"]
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
    name: "PyTorch & LoRA",
    summary: "Implemented Low-Rank Adaptation from scratch in pure PyTorch without peft — handling GPT-2's transposed Conv1D layout, fused-QKV slicing, completion-masked SFT loss, and lossless weight merging.",
    repos: ["lora-finetune-eval", "multimodal-search"]
  },
  {
    name: "C++17 Systems",
    summary: "Built zero-dependency C++17 engines from byte layouts up: an LSM-Tree KV store (arena skiplist, CRC WAL, SSTables, Bloom filters, compaction) and a 5.05M ops/s Limit Order Book with hand-rolled RFC 6455 WebSockets.",
    repos: ["lsm-kv-store", "order-engine", "analytics-dashboard"]
  },
  {
    name: "RAG & Retrieval Eval",
    summary: "Designed stage-attributed RAG evaluation decomposing failures across retrieval ceilings, unanswerable hallucination curves, Hybrid BM25 + RRF, MMR diversity re-ranking, and mutation-tested judges.",
    repos: ["rag-eval-harness", "agentic-ai-chatbots", "multimodal-search"]
  },
  {
    name: "XGBoost & MLOps",
    summary: "Productionized severely imbalanced fraud detection (0.173% prevalence) with Optuna TPE HPO, MLflow tracking & registry, TreeSHAP explanations, FastAPI serving, Evidently drift monitoring, and verified browser tree compilation.",
    repos: ["fraud-detection-MLOps", "ai-model-recommender", "cineai"]
  },
  {
    name: "SQL & DAG Warehousing",
    summary: "Architected a zero-dependency 21-model SQL warehouse with a Kahn topological DAG runner, BLAKE2b-proved incremental loads, SCD Type 2 point-in-time joins, MRR waterfalls, SRM-gated A/B testing, and B-tree index profiling.",
    repos: ["sql-prod-analytics"]
  },
  {
    name: "Quant Validation",
    summary: "Applied circular block bootstrap CIs, Monte Carlo permutation tests, Bailey & Lopez de Prado's Deflated Sharpe Ratio, paired bootstrap significance, and walk-forward validation to expose backtest overfitting.",
    repos: ["statvalid-backtester", "lora-finetune-eval", "rag-eval-harness"]
  },
  {
    name: "Causal ML & Bandits",
    summary: "Built S-, T-, and X-Learner CATE uplift estimators evaluated with Qini/AUUC and sleeping-dog curves, plus warm-started Bayesian Thompson Sampling bandits adapting to non-stationary LLM provider regressions.",
    repos: ["uplift-modelling", "ai-model-recommender"]
  },
  {
    name: "FastAPI & WebSockets",
    summary: "Built typed Pydantic v2 REST/WebSocket backends with lifespan singletons, asyncio.gather concurrent I/O fan-out, real-time progress streaming, and Docker containerization.",
    repos: ["fraud-detection-MLOps", "multimodal-search", "stock-research-engine", "agentic-ai-chatbots"]
  },
  {
    name: "CLIP, FAISS & WASM",
    summary: "Engineered OpenCLIP ViT-B/32 + FAISS exact/ANN multimodal retrieval and shipped client-side ML inference in WebAssembly via Transformers.js ONNX alongside distilled vanilla-JS inference engines.",
    repos: ["multimodal-search", "agentic-ai-chatbots", "tweet-sentiment-analysis"]
  },
  {
    name: "React & TypeScript",
    summary: "Every single one of my 15 repositories ships a live zero-backend browser demo on GitHub Pages — spanning React 19/TypeScript dashboards, SVG storage visualizers, and real-time matching terminals.",
    repos: ["stock-research-engine", "lsm-kv-store", "order-engine", "analytics-dashboard"]
  }
];

const PILLARS = [
  {
    kicker: "TRACK 01 · ML & GENAI FROM SCRATCH",
    title: "Parameter-Efficient Adaptation, Retrieval Diagnosis & Bandit Routing",
    brief: "Pure-PyTorch LoRA without peft, 7-class RAG error attribution, Thompson Sampling LLM routing, and CLIP+FAISS.",
    systems: "LoRA Fine-Tune & Eval, RAG Evaluation Harness, COMPASS Bandit Router, Multimodal CLIP Search, Agentic AI Chatbots, Tweet Sentiment Stacking.",
    benchmarks: "50.2% vs 48.7% full FT using 0.715% params (6.8 MB vs 937 MB optimizer state); RAG ceiling lifted 70.4% → 90.4%; 5.90x lower shift regret.",
    internals: "Conv1D transpose & fused-QKV slicing, completion-masked SFT loss, Hybrid BM25 + RRF, mutation-tested judges, warm-started Normal-Gamma Thompson Sampling.",
    verification: "230+ automated unit & property tests across tracks, paired bootstrap confidence intervals, and zero-server WASM/JS live browser ports."
  },
  {
    kicker: "TRACK 02 · LOW-LATENCY C++17 SYSTEMS",
    title: "Byte-Level Storage, Market Microstructure & Streaming Data Structures",
    brief: "Zero-dependency C++17 LSM-Tree KV store, 5.05M ops/s Limit Order Book, and cache-resident circular Segment Tree.",
    systems: "LSM-Tree Key-Value Store, Mini Order Matching Engine, Real-Time Analytics Dashboard.",
    benchmarks: "153,550 puts/s & 42.1x Bloom absent-key speedup; 5.05M ops/s steady & 12.37M/s burst LOB (p99 1.1 µs); <=48 nodes/query in 450 KiB RAM.",
    internals: "Arena skiplist memtables, CRC-32 WAL crash recovery, prefix-compressed SSTables, leveled compaction, int64 paise fixed-point math, raw RFC 6455 & POSIX TCP.",
    verification: "188,904 differential oracle assertions against std::map, torn-write crash simulation, and bit-exact TypeScript/TypedArray browser visualizers."
  },
  {
    kicker: "TRACK 03 · QUANTITATIVE VALIDATION & CAUSAL ML",
    title: "Anti-Overfitting Statistical Harnesses & Individual Treatment Effects",
    brief: "Deflated Sharpe Ratio backtesting, circular block bootstrap, and S/T/X-Learner uplift with sleeping-dog detection.",
    systems: "StatValid Backtester, Causal Uplift Modeling.",
    benchmarks: "DSR(188) = 0.359 exposes 0.98-Sharpe pure-noise winner; S-Learner hits 96.33 Qini (93% oracle) and +105% lift at 30% targeting budget.",
    internals: "1-bar structural execution lag, stationary/circular block bootstrap CIs, Monte Carlo permutation p-values, walk-forward decay, CART distillation to 2.6 KB JSON.",
    verification: "Look-ahead bias invariance tests, sleeping-dog optimal cutoff proofs (90.4%), and interactive client-side backtest & uplift explorers."
  },
  {
    kicker: "TRACK 04 · PRODUCTION MLOPS & ANALYTICS ENGINEERING",
    title: "Imbalanced Fraud Pipelines, SQL DAG Warehouses & Two-Stage RecSys",
    brief: "284k-row fraud MLOps with 1.6e-8 browser parity, 21-model Kahn-DAG SQL warehouse, async stock agents, and CineAI.",
    systems: "Fraud Detection MLOps, SQL Product Analytics Warehouse, Stock Research Engine, CineAI Recommender.",
    benchmarks: "0.8802 held-out PR-AUC at 0.173% prevalence; 334.5x index speedup & 31/31 SQL assertions across 612k events; 88.8% SVD variance.",
    internals: "Optuna TPE HPO, MLflow registry, TreeSHAP, Kahn topological SQL runner, BLAKE2b-proved incrementals, SCD Type 2, 0-cent MRR waterfall, SRM-gated A/B tests.",
    verification: "1.6e-8 float32 parity between Python XGBoost and browser evaluator, 0-cent accounting reconciliation, and full Docker/FastAPI serving."
  }
];

/* ========== 1. SCROLL PROGRESS HAIRLINE & NAV ACTIVE SPY ========== */
(function initScrollChrome() {
  const bar = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((a) => {
      const href = a.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  function update() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (bar) bar.style.transform = `scaleX(${progress})`;

    const probe = window.scrollY + window.innerHeight * 0.34;
    let activeId = null;
    for (const sec of sections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", activeId && a.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

/* ========== 2. AMBIENT PARAMETRIC CURVES + SUBTLE CURSOR-REACTIVE DUST ========== */
(function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0, t = 0;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  const particles = [];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (particles.length === 0) {
      const count = Math.min(44, Math.floor((w * h) / 36000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: 0.9 + Math.random() * 1.4,
          a: 0.14 + Math.random() * 0.25
        });
      }
    }
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
  }, { passive: true });
  window.addEventListener("mouseleave", () => {
    mouse.tx = -9999;
    mouse.ty = -9999;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    if (mouse.tx > -1000) {
      if (mouse.x < -1000) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
    }

    // Sweeping monochrome geometric arcs
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const baseY = h * (0.22 + i * 0.2);
      const amp = 42 + i * 16;
      const freq = 0.00135 + i * 0.00022;
      const phase = t * (0.0034 + i * 0.0007) + i * 1.5;
      for (let x = 0; x <= w; x += 26) {
        let y = baseY + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.42);
        if (mouse.tx > -1000) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const pull = (1 - dist / 220) * 18;
            y += dy > 0 ? pull : -pull;
          }
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.044 - i * 0.006})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Subtle floating dust + soft proximity links near pointer
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      let alpha = p.a;
      if (mouse.tx > -1000) {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < 170) {
          const k = 1 - d / 170;
          alpha = Math.min(0.68, p.a + k * 0.35);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${k * 0.11})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();
    }

    t += 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ========== 3. HERO TYPEWRITER (STARTS CLEAN ON FULL FIRST PHRASE) ========== */
(function initTypewriter() {
  const el = document.getElementById("hero-typed");
  if (!el) return;
  const phrases = [
    "ML Systems & Low-Latency C++17 Engineer",
    "From-Scratch PyTorch LoRA & Deterministic RAG Eval",
    "C++17 LSM-Tree Storage & 5.05M ops/s Order Book",
    "Quant Validation, Causal Uplift & Production MLOps"
  ];
  let pi = 0, ci = phrases[0].length, del = true;
  el.textContent = phrases[0];

  function tick() {
    const s = phrases[pi];
    if (!del) {
      ci++;
      el.textContent = s.slice(0, ci);
      if (ci === s.length) {
        del = true;
        setTimeout(tick, 2400);
        return;
      }
      setTimeout(tick, 34);
    } else {
      ci--;
      el.textContent = s.slice(0, ci);
      if (ci === 0) {
        del = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 18);
    }
  }
  setTimeout(tick, 3400);
})();

/* ========== 4. MAGNETIC BUTTONS & CLICK RIPPLE ========== */
function bindMagnetic(root = document) {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  root.querySelectorAll("[data-magnetic]").forEach((btn) => {
    if (btn.dataset.magBound) return;
    btn.dataset.magBound = "1";
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
      btn.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  root.querySelectorAll(".ripple-host").forEach((el) => {
    if (el.dataset.ripBound) return;
    el.dataset.ripBound = "1";
    el.addEventListener("click", (e) => {
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const span = document.createElement("span");
      span.className = "ripple";
      span.style.width = `${size}px`;
      span.style.height = `${size}px`;
      span.style.left = `${e.clientX - r.left - size / 2}px`;
      span.style.top = `${e.clientY - r.top - size / 2}px`;
      el.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });
}

/* ========== 5. 3D PERSPECTIVE TILT + CURSOR RADIAL GLARE ========== */
function bindTiltCards(root = document) {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  root.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    const maxTilt = card.classList.contains("project-card") ? 3.2 : 4.0;

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;
      card.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
      card.style.transform = `perspective(850px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

bindMagnetic();
bindTiltCards();

/* ========== 6. INTERACTIVE "TAP A SKILL" DRAWER ========== */
const skillBox = document.getElementById("skill-pills");
const drawer = document.getElementById("skill-drawer");
const sdTitle = document.getElementById("sd-title");
const sdSummary = document.getElementById("sd-summary");
const sdProjects = document.getElementById("sd-projects");
let activeSkill = null;

SKILLS.forEach((sk, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "skill-pill";
  btn.textContent = sk.name;
  btn.addEventListener("click", () => {
    btn.classList.remove("zap");
    void btn.offsetWidth;
    btn.classList.add("zap");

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

/* ========== 7. PROJECTS GALLERY + LIGHTBOX MODAL ========== */
const grid = document.getElementById("projects-grid");
const tabs = document.querySelectorAll(".f-tab");

function renderProjects(filter) {
  let list = PROJECTS;
  if (filter === "featured") list = PROJECTS.filter((p) => p.featured);
  else if (filter !== "all") list = PROJECTS.filter((p) => p.cat === filter);

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="project-card glass tilt-card">
      <div class="glare"></div>
      <div>
        <div class="p-shot" data-repo="${p.repo}" role="button" tabindex="0" aria-label="Inspect ${p.title}">
          <img src="assets/previews/${p.repo}.jpg" alt="${p.title} live demo preview" loading="lazy" />
          <div class="p-shot-overlay">
            <span class="p-inspect-pill">Inspect Benchmarks &nearr;</span>
          </div>
        </div>
        <div class="card-kicker">${p.kicker}</div>
        <h3>${p.title}</h3>
        <p class="p-desc">${p.desc}</p>
        <div class="p-signal">${p.highlight}</div>
        <div class="card-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>
      <div class="p-footer">
        <div class="p-links-group">
          <a class="p-link" href="https://yashit2005.github.io/${p.repo}/" target="_blank" rel="noopener">Live demo <span>&rarr;</span></a>
          <a class="p-link muted-link" href="https://github.com/Yashit2005/${p.repo}" target="_blank" rel="noopener">GitHub <span>&rarr;</span></a>
        </div>
        <button type="button" class="p-inspect-link" data-repo="${p.repo}">Details &nearr;</button>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll("[data-repo]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.repo));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(el.dataset.repo);
      }
    });
  });

  bindTiltCards(grid);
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

document.querySelectorAll("[data-open-repo]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openRepo));
});

/* ========== 8. EXPANDABLE ENGINEERING ARCHITECTURE TIMELINE ========== */
(function initPillars() {
  const host = document.getElementById("pillars-timeline");
  if (!host) return;
  host.innerHTML = PILLARS.map(
    (item, i) => `
    <div class="track-item">
      <div class="track-dot" aria-hidden="true"></div>
      <div class="track-card glass tilt-card ${i === 0 ? "open" : ""}" role="button" tabindex="0" aria-expanded="${i === 0 ? "true" : "false"}">
        <div class="glare"></div>
        <div class="track-top">
          <div>
            <div class="track-kicker">${item.kicker}</div>
            <h3 class="track-title">${item.title}</h3>
            <p class="track-brief">${item.brief}</p>
          </div>
          <span class="track-toggle">
            <span>${i === 0 ? "Hide" : "Inspect"}</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
        <div class="track-details">
          <div class="track-details-inner">
            <div class="detail-grid">
              <div class="detail-box">
                <h4>Systems Built</h4>
                <p>${item.systems}</p>
              </div>
              <div class="detail-box">
                <h4>Verified Benchmarks</h4>
                <p>${item.benchmarks}</p>
              </div>
              <div class="detail-box">
                <h4>Core Internals</h4>
                <p>${item.internals}</p>
              </div>
              <div class="detail-box">
                <h4>Testing &amp; Proof</h4>
                <p>${item.verification}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`
  ).join("");

  host.querySelectorAll(".track-card").forEach((card) => {
    function toggle(e) {
      if (e.target.closest(".track-details")) return;
      const isOpen = card.classList.toggle("open");
      card.setAttribute("aria-expanded", String(isOpen));
      const lbl = card.querySelector(".track-toggle span");
      if (lbl) lbl.textContent = isOpen ? "Hide" : "Inspect";
    }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(e);
      }
    });
  });

  bindTiltCards(host);
})();

/* ========== 9. CLICK-TO-COPY EMAIL WITH TOAST ========== */
(function initEmailCopy() {
  const btn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  if (!btn || !toast) return;
  let timer = null;
  btn.addEventListener("click", async () => {
    const email = "yashitkumar180@gmail.com";
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { copied = document.execCommand("copy"); } catch {}
      ta.remove();
    }
    toast.textContent = copied ? "Copied yashitkumar180@gmail.com" : "Email: yashitkumar180@gmail.com";
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
})();

/* ========== 10. SCROLL REVEAL + ANIMATED STAT COUNTERS ========== */
(function initRevealAndCounters() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");

        e.target.querySelectorAll("[data-count]").forEach((el) => {
          if (el.dataset.counted) return;
          el.dataset.counted = "1";
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const suffix = el.dataset.suffix || "";
          const start = performance.now();
          const dur = 950;
          function step(now) {
            const k = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - k, 3);
            const val = (target * eased).toFixed(decimals);
            el.textContent = `${val}${suffix}`;
            if (k < 1) requestAnimationFrame(step);
            else el.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
          requestAnimationFrame(step);
        });
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
})();

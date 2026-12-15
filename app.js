const PROJECTS = [
  {
    id: "P01", tier: 1, cat: "ml", domain: "LLM PEFT · PyTorch",
    title: "LoRA Fine-Tune & Eval",
    repo: "lora-finetune-eval",
    desc: "From-scratch PyTorch LoRA (zero peft) handling GPT-2 Conv1D transposes & fused-QKV slicing on leak-free compositional splits with paired bootstrap tests.",
    metrics: ["50.2% vs 48.7% full FT", "0.715% params", "65/65 tests"],
    stack: ["PyTorch", "Transformers", "distilgpt2", "Bootstrap"]
  },
  {
    id: "P02", tier: 1, cat: "ml", domain: "RAG Evaluation · IR",
    title: "RAG Evaluation Harness",
    repo: "rag-eval-harness",
    desc: "NumPy-only RAG evaluator decomposing errors across 7 outcome classes, multi-hop retrieval ceilings, abstention curves, and mutation-tested judges.",
    metrics: ["70.4% → 90.4% ceiling", "κ 0.809 judge", "85/85 tests"],
    stack: ["NumPy", "BM25", "RRF", "Permutation"]
  },
  {
    id: "P03", tier: 1, cat: "systems", domain: "C++17 · Storage Engine",
    title: "LSM-Tree Key-Value Store",
    repo: "lsm-kv-store",
    desc: "Zero-dependency C++17 storage engine with arena skiplist memtable, CRC-32 WAL, prefix-compressed SSTables, Bloom filters, LRU cache, and leveled compaction.",
    metrics: ["153.5k puts/s", "42.1x Bloom", "188,904 checks"],
    stack: ["C++17", "Skiplist", "SSTable", "Bloom Filter"]
  },
  {
    id: "P04", tier: 1, cat: "data", domain: "MLOps · Imbalanced Tabular",
    title: "Fraud Detection MLOps",
    repo: "fraud-detection-MLOps",
    desc: "End-to-end fraud pipeline on 284,807 transactions (0.173% fraud) with Optuna XGBoost/LightGBM, MLflow registry, SHAP, FastAPI, and float32 browser trees.",
    metrics: ["0.8802 PR-AUC", "1.6e-8 parity", "13/13 tests"],
    stack: ["XGBoost", "Optuna", "MLflow", "FastAPI"]
  },
  {
    id: "P05", tier: 1, cat: "data", domain: "SQL Warehouse · Analytics",
    title: "SQL Product Analytics Warehouse",
    repo: "sql-prod-analytics",
    desc: "Zero-dep 21-model SQLite warehouse with Kahn-DAG orchestration, BLAKE2b-proved incremental loads, SCD2, MRR waterfall, SRM-gated A/B test & index benchmarks.",
    metrics: ["31/31 assertions", "334x index speedup", "612k events"],
    stack: ["SQLite", "Kahn DAG", "SCD Type 2", "A/B + SRM"]
  },
  {
    id: "P06", tier: 2, cat: "ml", domain: "LLM Routing · Bandits",
    title: "COMPASS AI Model Recommender",
    repo: "ai-model-recommender",
    desc: "LangGraph multi-agent LLM router pairing a GBDT meta-learner with warm-started Bayesian Thompson Sampling and a 3D Quality-Cost-Latency Pareto optimizer.",
    metrics: ["R² 0.878", "5.90x lower regret", "30/30 tests"],
    stack: ["LangGraph", "Thompson Sampling", "GBDT", "FastAPI"]
  },
  {
    id: "P07", tier: 2, cat: "quant", domain: "Causal Inference · CATE",
    title: "Causal Uplift Modeling",
    repo: "uplift-modelling",
    desc: "From-scratch S-, T-, and X-Learner toolkit estimating individual treatment effects with Qini/AUUC evaluation and a distilled depth-5 CART browser engine.",
    metrics: ["96.33 Qini (93% oracle)", "+105% @ 30% budget"],
    stack: ["Causal ML", "S/T/X-Learner", "Qini", "CART"]
  },
  {
    id: "P08", tier: 2, cat: "quant", domain: "Quant Finance · Validation",
    title: "StatValid Backtester",
    repo: "statvalid-backtester",
    desc: "Causality-safe vectorized backtester with circular block bootstrap, permutation tests, Deflated Sharpe Ratio, and walk-forward validation.",
    metrics: ["DSR(188)=0.359 catches noise", "11/11 tests"],
    stack: ["Quant Stats", "Block Bootstrap", "DSR", "Walk-Forward"]
  },
  {
    id: "P09", tier: 2, cat: "systems", domain: "C++17 · Market Microstructure",
    title: "Mini Order Matching Engine",
    repo: "order-engine",
    desc: "Price-time-priority limit order book in C++17 with fixed-point int64 paise arithmetic, intrusive FIFO queues, and a hand-rolled HTTP + WebSocket server.",
    metrics: ["5.05M ops/s steady", "12.37M/s burst"],
    stack: ["C++17", "Limit Order Book", "RFC 6455 WS", "TypedArray"]
  },
  {
    id: "P10", tier: 2, cat: "ml", domain: "Multimodal · Vector Search",
    title: "Multimodal Image Search",
    repo: "multimodal-search",
    desc: "OpenCLIP ViT-B/32 dual-encoder image/text/hybrid search and zero-shot classifier backed by FAISS, FastAPI, and in-browser Transformers.js WASM.",
    metrics: ["<5 ms FlatIP", "Flickr30K R@10 ~0.68", "18/18 tests"],
    stack: ["OpenCLIP", "FAISS", "FastAPI", "WASM"]
  },
  {
    id: "P11", tier: 3, cat: "ml", domain: "Agents · Voice & Legal RAG",
    title: "Agentic AI Chatbots",
    repo: "agentic-ai-chatbots",
    desc: "Jatayu (3.37 ms TF-IDF+LogReg voice healthcare assistant with deterministic triage net + Whisper) and LawGPT (MiniLM + FAISS + MMR legal search).",
    metrics: ["3.37 ms p50 routing", "100% Recall@3", "36/36 tests"],
    stack: ["LangGraph", "Whisper", "MiniLM", "FAISS + MMR"]
  },
  {
    id: "P12", tier: 3, cat: "data", domain: "Multi-Agent · Full-Stack",
    title: "Stock Research Engine",
    repo: "stock-research-engine",
    desc: "FastAPI asyncio/WebSocket orchestrator running concurrent news & technicals agents with lexicon sentiment and a React 19 + TypeScript live board.",
    metrics: ["4 agents", "9 WS frames/run", "0 tsc errors"],
    stack: ["FastAPI", "asyncio", "WebSockets", "React 19 + TS"]
  },
  {
    id: "P13", tier: 3, cat: "ml", domain: "NLP · Feature Stacking",
    title: "Tweet Sentiment Classifier",
    repo: "tweet-sentiment-analysis",
    desc: "45,389-dim Sentiment140 classifier fusing word/char TF-IDF, MiniLM embeddings, and VADER, exported to a 2.25 MB zero-server JavaScript engine.",
    metrics: ["0.8119 F1 stacked", "0.8065 JS lite"],
    stack: ["TF-IDF", "MiniLM", "VADER", "Streamlit"]
  },
  {
    id: "P14", tier: 4, cat: "systems", domain: "C++17 · Streaming DSA",
    title: "Real-Time Analytics Dashboard",
    repo: "analytics-dashboard",
    desc: "3,600-bucket circular Segment Tree over sum/min/max/count monoids in ~450 KiB C++ RAM, served via raw POSIX TCP sockets to a React dashboard.",
    metrics: ["<=48 nodes/query", "450 KiB RAM"],
    stack: ["C++17", "Segment Tree", "POSIX TCP", "React"]
  },
  {
    id: "P15", tier: 4, cat: "data", domain: "RecSys · Two-Stage Funnel",
    title: "CineAI Recommender",
    repo: "cineai",
    desc: "Two-stage movie recommender pairing 20-component TruncatedSVD candidate retrieval with a 17-feature LightGBM pointwise ranker.",
    metrics: ["88.8% SVD var", "Top-40 -> Top-20"],
    stack: ["TruncatedSVD", "LightGBM", "Python", "Static JSON"]
  }
];

const grid = document.getElementById("projects-grid");
const buttons = document.querySelectorAll(".filter-btn");

function renderProjects(filter) {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  grid.innerHTML = list
    .map((p) => {
      const rankCls = p.tier === 1 ? "proj-rank t1" : "proj-rank";
      const metricsHtml = p.metrics.map((m) => `<span class="metric-chip">${m}</span>`).join("");
      const stackHtml = p.stack.map((s) => `<span class="stack-pill">${s}</span>`).join("");
      return `
        <article class="proj-card">
          <div>
            <div class="proj-top">
              <span class="${rankCls}">${p.id} · Tier ${p.tier}</span>
              <span class="proj-domain">${p.domain}</span>
            </div>
            <h3>${p.title}</h3>
            <p class="proj-desc">${p.desc}</p>
            <div class="proj-metrics">${metricsHtml}</div>
            <div class="proj-stack">${stackHtml}</div>
          </div>
          <div class="proj-links">
            <a class="link-demo" href="https://yashit2005.github.io/${p.repo}/" target="_blank" rel="noopener">Live Demo &#x2197;</a>
            <a class="link-code" href="https://github.com/Yashit2005/${p.repo}" target="_blank" rel="noopener">Source Code</a>
          </div>
        </article>
      `;
    })
    .join("");
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects("all");

const LINES = [
  "lora-finetune-eval: r=32 hits 50.2% EM with 0.715% params",
  "lsm-kv-store: 153.5k puts/s · 42.1x Bloom absent-read speedup",
  "order-engine: 5.05M ops/s steady · 12.37M ops/s crash burst",
  "rag-eval-harness: ceiling 70.4% -> 90.4% across 640 configs",
  "15 / 15 repos ship live interactive browser demos"
];
const typedEl = document.getElementById("typed-line");
let lineIdx = 0, charIdx = 0, deleting = false;

function tickType() {
  const cur = LINES[lineIdx];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = cur.slice(0, charIdx);
    if (charIdx === cur.length) {
      deleting = true;
      setTimeout(tickType, 1800);
      return;
    }
    setTimeout(tickType, 28);
  } else {
    charIdx--;
    typedEl.textContent = cur.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      lineIdx = (lineIdx + 1) % LINES.length;
      setTimeout(tickType, 300);
      return;
    }
    setTimeout(tickType, 15);
  }
}
tickType();

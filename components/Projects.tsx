"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import RevealText from "./RevealText";

const assetPath = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export type Section = {
  title: string;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  code?: string;
  datasets?: Array<{ name: string; bullets: string[] }>;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  description: string;
  color: string;
  accent: string;
  image: string;
  size: "large" | "small";
  details: {
    overview: string;
    approach: string[];
    bullets: string[];
    stack: string[];
    outcome: string;
    status?: "in-progress" | "complete";
    gallery?: { src: string; caption: string }[];
    sections?: Section[];
  };
};

export const projects: Project[] = [
  {
    id: "01",
    title: "Lean Six Sigma",
    category: "Process Engineering",
    tags: ["Minitab", "Six Sigma", "Regression"],
    year: "2025",
    description:
      "Root cause analysis and improvement proposal for a garment production bottleneck — projected 67% rework reduction (simulated).",
    color: "#0d1a14",
    accent: "#10b981",
    image: assetPath("/images/lean-thumbnail.png"),
    size: "large",
    details: {
      overview:
        "Applied DMAIC to study rework at a bottleneck stage in garment production. Baseline data is real; the after-improvement results are simulated to estimate the effect of the proposed changes, and were not measured in a factory.",
      approach: [
        "Scoped the problem to the bottleneck stage; collected 30-day rework and process time data across operators and shifts.",
        "Shortlisted 2 of 8 suspected causes using Regression Analysis and 5M Fishbone diagrams in Minitab.",
        "Proposed a standardized work method and control plan, then compared baseline data with simulated after-improvement data.",
      ],
      bullets: [
        "Analyzed possible causes of rework at the bottleneck stage by running Regression Analysis, 5 Whys, and 5M Fishbone diagrams on Garment Perfection and Process Time datasets in Minitab.",
        "Projected a 67% reduction in rework, from 14.98% to 5%, by proposing a standardized bottleneck stage and control plan.",
      ],
      stack: ["Minitab", "DMAIC", "Regression Analysis", "Fishbone Diagram", "5 Whys"],
      outcome: "Projected 67% rework reduction (14.98% → 5%, simulated)",
      status: "complete",
      gallery: [
        {
          src: assetPath("/images/lean-regression.png"),
          caption: "Regression Analysis (Minitab) — Fitted Line Plots showing the relationship between Process Time and two sub-steps (Placing shirt on table, Folding shirt). R² is low (2.3% and 0.7%), so neither step explains process time on its own; the result was read alongside the other root-cause tools.",
        },
        {
          src: assetPath("/images/lean-hypothesis.png"),
          caption: "Hypothesis Testing — Histograms of Total Process Time: real baseline (n = 1,962) vs. simulated after-improvement data (n = 2,000). The test describes the projected scenario, not a measured factory result.",
        },
        {
          src: assetPath("/images/lean-results.png"),
          caption: "Projected Results — Rework from 14.98% to 5% (67% reduction) and mean process time from 51.97s to 29.79s. After-improvement values are simulated.",
        },
        {
          src: assetPath("/images/lean-control-chart.png"),
          caption: "Control Chart (I-MR) — Simulated rework time after improvement. Most points are 0 (no redo); the spikes beyond the control limits are redo events that a control plan would need to flag and investigate.",
        },
      ],
    },
  },
  {
    id: "02",
    title: "Content Performance Analytics",
    category: "Data Analytics",
    tags: ["Python", "Apify API", "Dashboard"],
    year: "2026",
    description:
      "End-to-end content analytics pipeline — scraped 70 competitor videos, built a heuristic viral scoring model, tracked 23 published videos across 5 weeks. 12,284 total views · ER trend 4.8% → 7.0%.",
    color: "#1a1400",
    accent: "#f59e0b",
    image: assetPath("/images/content-dashboard.png"),
    size: "large",
    details: {
      overview:
        "Built a data-driven content strategy pipeline for a self-run short-form video channel. Covered two phases: competitor intelligence (what performs well in the niche) and own-channel performance modeling (how the algorithm responds to a new account).",
      approach: [
        "Scraped 70 competitor videos via Apify API; structured data across hook type, topic cluster, and posting time to identify patterns in the niche.",
        "Built a heuristic weighted scoring model using Watch Full %, Save Rate, and Like Rate — weights calibrated to new-account cold-start algorithm signals observed in own-channel data.",
        "Tracked own-channel metrics weekly across 23 published videos (W19–W23); built an HTML dashboard in Python surfacing views trend, ER, save rate, and viral score — 12,284 total views, ER improved from 4.8% to 7.0%, 18 followers gained.",
      ],
      bullets: [
        "Identified content performance patterns for a self-run short-form video channel by scraping 70 competitor videos via Apify API and mining patterns across hook type, topic cluster, and posting time in Python.",
        "Quantified TikTok algorithm response signals for a new-account cold-start context by designing a weighted scoring model using Watch Full %, Save Rate, and Like Rate — avg views per video increased 141% W19→W20; ER trend improved from 4.8% to 7.0% across 5 tracked weeks.",
        "Visualized weekly content performance across 23 published videos by building an HTML dashboard in Python — total 12,284 views, 154 saves, 603 likes, and 18 followers gained over W19–W23.",
      ],
      stack: ["Python", "Apify API", "HTML Dashboard", "Data Mining", "Weighted Scoring Model"],
      outcome: "12,284 total views · 23 videos · 18 followers · ER trend: 4.8% → 7.0% (W19–W23)",
      status: "in-progress",
      gallery: [
        {
          src: assetPath("/images/content-performance-dashboard.png"),
          caption: "All-Time Dashboard (W19–W23, 23 videos) — Built in Python. Shows weekly Views trend, ER + Save Rate trend, and per-episode breakdown across all published videos. Total: 12,284 views · 154 saves · 6.2% avg ER · 18 followers.",
        },
        {
          src: assetPath("/images/content-data-table.png"),
          caption: "Per-Episode Data Table — Real metrics from the live TikTok account. Each row shows Views, ER, Save Rate, Watch Full %, Followers gained, and algorithm Verdict (Good / Watch / Low) per episode.",
        },
      ],
      sections: [
        {
          title: "Business Context",
          bullets: [
            "TikTok's algorithm delivers immediate FYP reach (~91–96%) to new creators — low-cost, fast-feedback testing environment.",
            "Niche validated: @bit.mt.cht (ER 9.33%) and @problem7174 (ER 8.34%) both operate on identical slideshow format, confirming demand for this content type.",
            "Future monetization path: affiliate marketing, digital products, and brand sponsorships once audience reaches critical mass.",
          ],
        },
        {
          title: "Data Sources",
          datasets: [
            {
              name: "Dataset 1 — TikTok Competitor Analytics (Apify)",
              bullets: [
                "Source: clockworks/free-tiktok-scraper via Apify API",
                "Scope: @bit.mt.cht (39 videos) + @problem7174 (31 videos)",
                "Format: JSON  (data/tiktok-research/*/analytics.json, videos-raw.json)",
                "Key fields: video_id, views, likes, comments, shares, saves, watch_time, hashtags, caption, post_time",
                "Size: ~2 MB raw JSON",
              ],
            },
            {
              name: "Dataset 2 — TikTok Studio Analytics (Manual Entry)",
              bullets: [
                "Source: TikTok Studio dashboard — entered manually each week",
                "Format: Markdown tables  (data/performance-inputs/perf-{WW}.md)",
                "Key fields: views, likes, comments, shares, saves, avg_watch_s, watch_full_%, fyp_%, profile_%, new_followers",
                "Range: W19 (Ep. 1–5) → W21 (Ep. 13–18) → ongoing",
                "Size: ~50 KB cumulative, growing ~5 KB/week",
              ],
            },
            {
              name: "Dataset 3 — YouTube Transcripts",
              bullets: [
                "Source (priority order): NotebookLM MCP → yt-dlp SRT → Supadata API",
                "Notebook: 'Cam Sac — YouTube Research'  (ID: 9a6a9856)",
                "Channels: @AlexHormozi, @danmartell, @AndreiJikh, @duythanhish, @DiaryOfACEO",
                "Local cache: data/youtube-scanner/transcripts/{video_id}.json",
              ],
            },
            {
              name: "Dataset 4 — Content Output Library",
              bullets: [
                "Source: Generated by Agent 3 (YouTube Content Synthesizer)",
                "Format: Markdown  (output/captions/ready-to-post/cam-sac-tap-N.md)",
                "Key fields: source_url, formula, topic_cluster, status, caption text, screenshot brief",
                "Size: 26+ files, ~150 KB total",
              ],
            },
          ],
        },
        {
          title: "Technology Stack",
          table: {
            headers: ["Layer", "Tool", "Why Chosen"],
            rows: [
              ["TikTok Scraping",     "Apify free-tiktok-scraper",     "No blocking, free tier available, clean JSON output"],
              ["YouTube Transcript",  "NotebookLM MCP (primary)",       "Semantic search, high-quality transcripts, persistent notebook with multi-video index"],
              ["Transcript Fallback", "yt-dlp + Supadata API",          "Free, fast, local JSON cache — offline availability"],
              ["Screenshot Pipeline", "Playwright + PIL (youtube_card.py)", "Reproducible, batchable, standardized output format at 3x DPI"],
              ["Data Storage",        "Markdown files (.md)",            "Human-readable, git-friendly, zero setup cost — appropriate for <500 records"],
              ["Content IDE",         "Claude Code (VSCode ext.)",       "AI + file editing + MCP tools in one session; native tool use"],
              ["Task Automation",     "Claude AI Agents (1–4)",          "Context-aware, memory-enabled, flexible output — no code maintenance for logic changes"],
            ],
          },
        },
        {
          title: "Project Architecture",
          code:
`Content Data Analysis/
├── CLAUDE.md                 ← System brain — read at start of every session
├── agents/
│   ├── agent-1-tiktok-scraper.md      PAUSED
│   ├── agent-1b-trend-check.md        PAUSED
│   ├── agent-2-strategy-analyst.md    PAUSED
│   ├── agent-3-youtube-synthesizer.md ACTIVE
│   └── agent-4-performance-check.md   ACTIVE
├── data/
│   ├── tiktok-research/      ← Apify scrape output
│   ├── performance-inputs/   ← Manual TikTok Studio data per week
│   └── youtube-scanner/transcripts/  ← Supadata cache {video_id}.json
├── output/
│   ├── captions/ready-to-post/  ← cam-sac-tap-N.md  (N = 1..26+)
│   └── reports/              ← weekly-analysis, performance, QA reports
├── reference/
│   ├── caption-formulas.md   ← 5 formulas with full templates
│   ├── hashtag-strategy.md   ← 3-4-3 hashtag system
│   └── screenshot-preferences.md
└── scripts/
    ├── youtube_card.py        ← CANONICAL screenshot tool
    └── batch_screenshots.py   ← Batch runner + preflight check`,
        },
        {
          title: "Weekly KPI Dashboard",
          table: {
            headers: ["Metric", "Target", "W19", "W20", "W21", "W22", "W23"],
            rows: [
              ["Total Views",         "—",        "~1,300",  "~5,000",   "~1,400",   "~1,400",  "~2,500"],
              ["Avg Views / Video",   "> 800",    "260",     "714",      "233",      "~350",    "~625"],
              ["Engagement Rate",     "> 8%",     "~4.8%",   "~6.0%",    "~6.2%",    "~7.0%",   "~7.0%"],
              ["Save Rate",           "> 3%",     "~0.7%",   "~1.0%",    "~0.8%",    "~1.0%",   "~1.5%"],
              ["Watch Full %",        "> 28%",    "~22%",    "~26.1%",   "~22.4%",   "~25%",    "~26%"],
              ["Viral Score (best)",  "> 100",    "~60",     "145.9",    "~80",      "~90",     "~110"],
              ["New Followers",       "growing",  "3",       "8",        "2",        "3",       "2"],
            ],
          },
        },
      ],
    },
  },
  {
    id: "03",
    title: "USAID Global Health Supply Chain Analysis",
    category: "Supply Chain Analytics",
    tags: ["Python", "Pandas", "Logistics Audit"],
    year: "2026",
    description:
      "Global health logistics audit across 7,020 international deliveries — shipment lineage consolidation, air vs. truck overlap matching, and retrospective audit simulation.",
    color: "#0a192f",
    accent: "#38bdf8",
    image: assetPath("/images/usaid-dashboard.png"),
    size: "large",
    details: {
      overview:
        "Independent analysis of public, historical ARV medicine and test kit shipments from the USAID Supply Chain Management System (SCMS). Reconstructed document lineage from 10,324 line items into 7,020 verified shipments, compared delivery delay burden across 43 countries, checked how shipment mix affects the Air/Truck comparison, and tested review-priority rules in a retrospective simulation. Not work performed for USAID.",
      approach: [
        "Consolidated line-item data into 7,020 clean ASN/DN shipment batches; checked completeness of freight cost reporting (88.2% numerical coverage).",
        "Ranked country delay burden using a 30-day cap per delivery to prevent extreme outlier distortion; identified 3 countries accounting for 42.4% of capped delay days.",
        "Uncovered Simpson's paradox in transportation modes: crude delay rate showed Truck (20.6%) higher than Air (8.5%), but standardizing within comparable country, product, sourcing and year groups reversed the gap (Air 16.1% vs. Truck 14.1%).",
        "Simulated 10% sampling review policies across 1,000 seeds on 928 test shipments to benchmark historical priority heuristics against uniform random auditing.",
      ],
      bullets: [
        "Identified 3 destination countries accounting for 42.4% of delay days (capped at 30 per record) across 7,020 delivery records by consolidating raw order lines and tracking delay metrics in Python.",
        "Compared Air and Truck delay rates within similar country, product, sourcing and year groups to show how shipment mix changes the result.",
        "Tested review-priority rules on 928 historical records against random selection; the priority rule did not perform better, so it was not recommended for automatic use.",
      ],
      stack: ["Python", "Pandas", "NumPy", "Statistical Audit", "Logistics KPI Design", "Wilson Score Intervals"],
      outcome: "7,020 deliveries audited · 42.4% of capped delay burden in 3 countries · 25 comparable transport cells identified",
      status: "complete",
      gallery: [
        {
          src: assetPath("/images/usaid-dashboard.png"),
          caption: "USAID SCMS Analytics Dashboard — Visual overview of 7,020 audited deliveries, tracking country late rates, 30-day capped delay burden, lead time distributions, and freight coverage.",
        },
        {
          src: assetPath("/images/usaid-country-burden.png"),
          caption: "Country Delay Burden (Capped at 30 days/shipment) — Pareto distribution of historical delay impact across destination countries: South Africa, Nigeria, and Mozambique carry the largest historical burden.",
        },
        {
          src: assetPath("/images/usaid-air-truck.png"),
          caption: "Air vs. Truck Delay Rate Comparison — Crude rate (Air 8.5% vs. Truck 20.6%) next to standardized rates in 25 comparable groups (Air 16.1% vs. Truck 14.1%), showing the effect of shipment mix.",
        },
        {
          src: assetPath("/images/usaid-pilot-result.png"),
          caption: "Retrospective Pilot Simulation (1,000 Seeds) — Benchmarking historical burden priority against random sampling on 928 completed shipments; the priority rule found no severe delays, while random selection found about 4.5 on average.",
        },
      ],
      sections: [
        {
          title: "Supply Chain Problem & Lineage Audit",
          bullets: [
            "Raw SCMS dataset contained 10,324 line items mapped across 6,233 PO/SO codes and 7,030 ASN/DN batches. Order lines shared single freight charges and customs declarations at the batch level.",
            "Enforced strict document lineage: designated First Line items for batch freight/weight allocation while summing commodity value across sub-lines, to avoid double-counting.",
            "Flagged 10 inconsistent shipments with conflicting delivery dates across lines, removing them from KPI calculations into a dedicated discrepancy log.",
            "Freight was not reported as a number for 832 records: 593 had freight included in commodity price and 239 were invoiced separately. These were kept as separate statuses instead of being filled with zero.",
          ],
        },
        {
          title: "Analytical Milestones & Scorecard",
          table: {
            headers: ["Logistics Metric", "Audited Scope", "Empirical Value", "Operational Implication"],
            rows: [
              ["Network Scope", "Clean Deliveries", "7,020 ASN/DN", "10 excluded due to cross-line date discrepancies"],
              ["Base Late Rate", "Delivered > Scheduled", "11.37% (798 records)", "Median delay: 12.0 days; 90th percentile: 49.0 days"],
              ["Severe Delays", "Delay ≥ 30 Days", "166 deliveries", "South Africa accounts for 58 of 166"],
              ["Delay Burden Cap", "Sum min(Delay, 30d)", "11,344 days", "Mitigates outlier leverage (raw delay sum: 15,896 days)"],
              ["Freight Reporting", "Valid Numeric Freight", "88.17% coverage", "$68.8M recorded freight; excludes separate billing channels"],
              ["Lead Time (Direct)", "PO Sent → Delivered", "Median 98.0 days", "P90 of 214 days; requires buffer planning for direct drop lanes"],
            ],
          },
        },
        {
          title: "Simpson's Paradox in Transportation Modes",
          bullets: [
            "Crude aggregate statistics suggested Truck deliveries had more than double the delay rate of Air shipments (20.6% vs. 8.5%).",
            "Constructed a 4-dimensional stratification matrix (Country × Product Group × Fulfillment Channel × Delivered Year) with a minimum threshold of n ≥ 5 shipments per mode.",
            "Identified 25 strictly comparable overlap cells (538 Air shipments, 568 Truck shipments). Within these groups, standardized delay rates reversed to Air 16.1% vs. Truck 14.1%.",
            "The crude comparison therefore reflects shipment mix as well as mode. The overlap is narrow and urgency and route are not recorded, so the data does not support recommending a mode change.",
          ],
        },
        {
          title: "Retrospective Audit Simulation Protocol",
          bullets: [
            "Evaluated the operational risk of using historical performance rankings to guide annual audit inspections (budgeted at 10% of completed deliveries, or ~92 shipments).",
            "Tested on 928 shipments from 2014 against a 5,507-shipment training history (2006–2013) across 1,000 Monte Carlo seeds with strict temporal isolation.",
            "Empirical finding: Historical burden priority achieved 0.0% severe delay recall in 2014 because the top-ranked countries (South Africa, Nigeria) had no severe delays among that year's test records.",
            "Conclusion: historical rankings help decide where to look into past records, but should not automatically select records in a later period.",
          ],
        },
      ],
    },
  },
  {
    id: "04",
    title: "DataCo On-Time Delivery Risk Detection",
    category: "Machine Learning & Ops",
    tags: ["Python", "TimeSeriesSplit", "Risk Modeling"],
    year: "2026",
    description:
      "Team project on late-delivery risk across 62,897 orders — my part was the tree-based models and their interpretation.",
    color: "#0f172a",
    accent: "#818cf8",
    image: assetPath("/images/dataco-thumbnail.svg"),
    size: "small",
    details: {
      overview:
        "Course team project (ME3297, HCMUT) on whether late orders can be flagged at order release, using the public DataCo dataset. Six models were compared with business-rule baselines on a later time period. I led the tree models and their interpretation; teammates led data preparation, validation design, the cost model and the other models.",
      approach: [
        "Trained decision tree, random forest and gradient boosting models on 28 order-level features known at order release (my part).",
        "Read the tree splits and permutation importance to explain what drives the predictions (my part).",
        "The team trained on 49,826 earlier orders and tested once on 13,071 later orders, with 5 time-ordered validation folds.",
        "The team compared flagging policies under assumed costs of late orders and false alarms.",
      ],
      bullets: [
        "Compared decision tree, random forest and gradient boosting models with business-rule baselines in a team project covering 62,897 valid orders.",
        "Explained that shipping mode and order hour carry almost all of the predictive signal, using tree splits and permutation importance.",
        "Found that a simple lookup table performed as well as the best tree model, which supported the team's recommendation to use the simpler rule.",
      ],
      stack: ["Python", "scikit-learn", "Decision Tree", "Random Forest", "Gradient Boosting", "Permutation Importance"],
      outcome: "Decision tree PR-AUC 0.861 on later orders · lookup table 0.859 · team recommended the simpler lookup table",
      status: "complete",
      sections: [
        {
          title: "Problem & Data",
          bullets: [
            "Decision: should an order be treated as high-risk before it leaves the warehouse?",
            "The raw file has 180,519 order lines and 53 columns; 62,897 orders remain after removing cancelled and suspected-fraud orders.",
            "57.3% of orders are late overall, but this varies by shipping mode: First Class 100%, Second Class 80%, Same Day 48%, Standard Class 40%.",
            "Columns known only after the outcome, such as actual shipping days, delivery status and shipping date, were excluded from the features.",
          ],
        },
        {
          title: "Results on Later Orders",
          table: {
            headers: ["Method", "PR-AUC", "ROC-AUC", "Net saving / order (assumed costs)"],
            rows: [
              ["Rule: First & Second Class", "0.794", "0.724", "$3.23"],
              ["Lookup table", "0.859", "0.777", "$5.61"],
              ["Decision tree", "0.861", "0.780", "$5.60"],
              ["Random forest", "0.858", "0.782", "$5.58"],
              ["Gradient boosting", "0.860", "0.781", "$5.62"],
            ],
          },
        },
        {
          title: "Limits",
          bullets: [
            "Within Standard and Second Class (79% of test orders), the models rank orders no better than chance (ROC-AUC about 0.47–0.52).",
            "Delivery times in this dataset follow patterns that appear to be generated, so the findings need checking on real delivery records.",
            "Savings come from the team's cost assumptions. The model was not deployed.",
          ],
        },
      ],
    },
  },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [6, -6]), { stiffness: 150, damping: 16 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-6, 6]), { stiffness: 150, damping: 16 });

  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleTiltReset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.1 }}
      onClick={() => onSelect(project)}
      onMouseMove={handleTilt}
      onMouseLeave={handleTiltReset}
      className={`group relative cursor-pointer rounded-2xl overflow-hidden ${
        project.size === "large" ? "md:col-span-2" : "md:col-span-1"
      }`}
      style={{
        background: "rgba(255,255,255,0.70)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.85)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9)",
        rotateX,
        rotateY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      whileHover={{
        y: -6,
        boxShadow: "0 16px 48px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.9)",
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden" style={{ height: project.size === "large" ? "200px" : "150px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: "center center" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = assetPath("/images/content-dashboard.png");
          }}
        />
        {/* Gradient fade to card */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(255,255,255,0) 40%, rgba(255,255,255,0.92) 100%)",
          }}
        />
        {/* ID badge */}
        <span className="absolute top-3 left-4 text-[10px] font-mono text-white/80 bg-black/25 px-2 py-0.5 rounded-full backdrop-blur-sm">
          {project.id}
        </span>

        {/* Status badge */}
        <span className="absolute bottom-3 left-4 flex items-center gap-1.5 text-[10px] font-medium text-white px-2.5 py-1 rounded-full backdrop-blur-sm"
          style={{ background: project.details.status === "complete" ? "rgba(16,185,129,0.75)" : "rgba(0,0,0,0.40)" }}
        >
          {project.details.status === "in-progress" && (
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          )}
          {project.details.status === "complete" ? "Done" : "On Progress"}
        </span>
        {/* Tags */}
        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 justify-end">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2.5 py-0.5 rounded-full text-white/90 uppercase tracking-wide backdrop-blur-sm"
              style={{ background: "rgba(0,0,0,0.30)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between p-5 md:p-6" style={{ minHeight: project.size === "large" ? "160px" : "140px" }}>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[10px] px-2.5 py-0.5 rounded-full font-medium uppercase tracking-wider"
              style={{ background: project.accent + "18", color: project.accent }}
            >
              {project.category}
            </span>
            <span className="text-[10px] text-[#9090a8]">{project.year}</span>
          </div>
          <h3 className="text-lg md:text-xl font-bold text-[#0d0d14] mb-1.5 leading-tight">
            {project.title}
          </h3>
          <p className="text-xs text-[#606078] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Arrow link */}
        <div className="mt-4 flex items-center gap-2 text-xs text-[#9090a8] group-hover:text-[#0d0d14] transition-colors duration-200">
          <span>View project</span>
          <svg
            className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M1 6h10M6 1l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ onSelect }: { onSelect: (p: Project) => void }) {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32">
      {/* Section header */}
      <div ref={titleRef} className="flex items-end justify-between mb-12">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[10px] text-[#9090a8] uppercase tracking-[0.2em] mb-3"
          >
            Selected work
          </motion.p>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase tracking-tighter text-[#0d0d14] leading-none">
            <RevealText text="Projects" stagger={0.05} duration={0.75} />
          </h2>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden md:block text-xs text-[#9090a8] text-right max-w-[200px]"
        >
          Data analytics, process engineering, and ML systems.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";

const AI_PROVIDERS = {
  anthropic: {
    name: "Anthropic",
    color: "#CC785C",
    models: [
      { id: "claude-opus-4", name: "Claude Opus 4", inputCost: 15, outputCost: 75, desc: "Most powerful, best for complex codebases" },
      { id: "claude-sonnet-4", name: "Claude Sonnet 4", inputCost: 3, outputCost: 15, desc: "Balanced speed and intelligence" },
      { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", inputCost: 0.25, outputCost: 1.25, desc: "Fastest, great for simple tasks" },
    ],
  },
  openai: {
    name: "OpenAI",
    color: "#10A37F",
    models: [
      { id: "gpt-4o", name: "GPT-4o", inputCost: 5, outputCost: 15, desc: "Flagship model, great all-rounder" },
      { id: "o3", name: "o3", inputCost: 10, outputCost: 40, desc: "Best reasoning, ideal for hard problems" },
      { id: "gpt-4o-mini", name: "GPT-4o mini", inputCost: 0.15, outputCost: 0.6, desc: "Ultra cheap, high speed" },
    ],
  },
  google: {
    name: "Google",
    color: "#4285F4",
    models: [
      { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", inputCost: 3.5, outputCost: 10.5, desc: "Best Gemini, huge context window" },
      { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash", inputCost: 0.1, outputCost: 0.4, desc: "Fast and cheap with great quality" },
      { id: "gemini-1.5-flash", name: "Gemini 1.5 Flash", inputCost: 0.075, outputCost: 0.3, desc: "Budget-friendly option" },
    ],
  },
  meta: {
    name: "Meta (via Groq)",
    color: "#0668E1",
    models: [
      { id: "llama-3.1-405b", name: "Llama 3.1 405B", inputCost: 0.9, outputCost: 0.9, desc: "Most powerful open model, fastest on Groq" },
      { id: "llama-3.3-70b", name: "Llama 3.3 70B", inputCost: 0.59, outputCost: 0.79, desc: "Excellent quality at low cost" },
    ],
  },
  deepseek: {
    name: "DeepSeek",
    color: "#7C5CBF",
    models: [
      { id: "deepseek-r1", name: "DeepSeek R1", inputCost: 0.55, outputCost: 2.19, desc: "Top reasoning model, rivals o1" },
      { id: "deepseek-v3", name: "DeepSeek V3", inputCost: 0.27, outputCost: 1.1, desc: "Incredibly cheap, strong coder" },
    ],
  },
};

const VM_SIZES = [
  { id: "t3.medium", label: "t3.medium", cpu: 2, ram: 4, storage: 20, costPerHour: 0.0416, monthlyCost: 30.37, badge: null },
  { id: "t3.large", label: "t3.large", cpu: 2, ram: 8, storage: 30, costPerHour: 0.0832, monthlyCost: 60.74, badge: "Recommended" },
  { id: "t3.xlarge", label: "t3.xlarge", cpu: 4, ram: 16, storage: 50, costPerHour: 0.1664, monthlyCost: 121.47, badge: null },
  { id: "t3.2xlarge", label: "t3.2xlarge", cpu: 8, ram: 32, storage: 100, costPerHour: 0.3328, monthlyCost: 242.94, badge: "Power" },
  { id: "m5.xlarge", label: "m5.xlarge", cpu: 4, ram: 16, storage: 50, costPerHour: 0.192, monthlyCost: 140.16, badge: null },
  { id: "m5.2xlarge", label: "m5.2xlarge", cpu: 8, ram: 32, storage: 100, costPerHour: 0.384, monthlyCost: 280.32, badge: null },
];

const CODE_SIZES = [
  { id: "xs", label: "Micro", desc: "< 200 lines", tokens: 20000, icon: "◇" },
  { id: "sm", label: "Small", desc: "200–1K lines", tokens: 80000, icon: "◈" },
  { id: "md", label: "Medium", desc: "1K–5K lines", tokens: 400000, icon: "◆" },
  { id: "lg", label: "Large", desc: "5K–20K lines", tokens: 1500000, icon: "⬡" },
  { id: "xl", label: "Enterprise", desc: "20K+ lines", tokens: 6000000, icon: "⬢" },
];

const SESSIONS_OPTIONS = [5, 10, 20, 50, 100, 200];

export default function NewProject() {
  const [step, setStep] = useState(1);
  const [projectName, setProjectName] = useState("");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedVM, setSelectedVM] = useState("t3.large");
  const [codeSize, setCodeSize] = useState("md");
  const [sessionsPerMonth, setSessionsPerMonth] = useState(20);
  const [animateIn, setAnimateIn] = useState(true);

  const provider = selectedProvider ? AI_PROVIDERS[selectedProvider] : null;
  const model = selectedModel ? provider?.models.find(m => m.id === selectedModel) : null;
  const vm = VM_SIZES.find(v => v.id === selectedVM);
  const size = CODE_SIZES.find(s => s.id === codeSize);

  const inputTokensPerSession = size ? size.tokens * 0.4 : 0;
  const outputTokensPerSession = size ? size.tokens * 0.6 : 0;
  const monthlyAICost = model
    ? ((inputTokensPerSession * model.inputCost + outputTokensPerSession * model.outputCost) / 1_000_000) * sessionsPerMonth
    : 0;
  const monthlyVMCost = vm ? vm.monthlyCost : 0;
  const totalMonthly = monthlyAICost + monthlyVMCost;

  const goNext = () => {
    setAnimateIn(false);
    setTimeout(() => { setStep(s => s + 1); setAnimateIn(true); }, 150);
  };
  const goBack = () => {
    setAnimateIn(false);
    setTimeout(() => { setStep(s => s - 1); setAnimateIn(true); }, 150);
  };

  const canProceed = [
    projectName.trim().length > 2,
    !!selectedProvider,
    !!selectedModel,
    !!selectedVM,
    !!codeSize,
  ];

  const steps = ["Name", "AI", "Model", "VM", "Estimate"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      color: "#E8E8F0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 20px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Syne:wght@400;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0F; }
        ::-webkit-scrollbar-thumb { background: #2A2A3F; border-radius: 2px; }
        input:focus { outline: none; }
        .card-hover { transition: all 0.2s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-2px); }
        .step-fade { transition: opacity 0.15s ease, transform 0.15s ease; }
        .step-fade.in { opacity: 1; transform: translateY(0); }
        .step-fade.out { opacity: 0; transform: translateY(8px); }
        .glow-btn { transition: all 0.2s ease; }
        .glow-btn:hover { transform: translateY(-1px); box-shadow: 0 0 20px rgba(255,255,255,0.15); }
        .glow-btn:active { transform: translateY(0); }
      `}</style>

      {/* Header */}
      <div style={{ width: "100%", maxWidth: 720, marginBottom: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4AFF91", boxShadow: "0 0 8px #4AFF91" }} />
          <span style={{ fontSize: 11, color: "#4AFF91", letterSpacing: 3, textTransform: "uppercase" }}>New Project</span>
        </div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, margin: 0, letterSpacing: -1 }}>
          Configure your agent
        </h1>
      </div>

      {/* Step Indicator */}
      <div style={{ display: "flex", gap: 0, marginBottom: 48, width: "100%", maxWidth: 720 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: i + 1 < step ? "#4AFF91" : i + 1 === step ? "#fff" : "#1A1A2E",
                border: i + 1 === step ? "none" : i + 1 < step ? "none" : "1px solid #2A2A3F",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 600,
                color: i + 1 < step ? "#0A0A0F" : i + 1 === step ? "#0A0A0F" : "#444",
                transition: "all 0.3s ease",
              }}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 10, color: i + 1 === step ? "#fff" : "#444", letterSpacing: 1, textTransform: "uppercase" }}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 1, background: i + 1 < step ? "#4AFF91" : "#1A1A2E", marginBottom: 22, transition: "all 0.3s ease" }} />
            )}
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div
        className={`step-fade ${animateIn ? "in" : "out"}`}
        style={{ width: "100%", maxWidth: 720 }}
      >
        {/* STEP 1: Name */}
        {step === 1 && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 32, letterSpacing: 0.5 }}>
              What are you building? Give your project a name.
            </p>
            <input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              onKeyDown={e => e.key === "Enter" && canProceed[0] && goNext()}
              placeholder="e.g. my-saas-app"
              style={{
                width: "100%", padding: "18px 24px",
                background: "#0F0F1A", border: "1px solid #2A2A3F",
                borderRadius: 8, color: "#E8E8F0",
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 22,
                letterSpacing: 1,
              }}
              autoFocus
            />
            <p style={{ color: "#333", fontSize: 11, marginTop: 12 }}>Press Enter or click Next to continue</p>
          </div>
        )}

        {/* STEP 2: Provider */}
        {step === 2 && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 32 }}>Choose your AI provider.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {Object.entries(AI_PROVIDERS).map(([key, p]) => (
                <div
                  key={key}
                  className="card-hover"
                  onClick={() => { setSelectedProvider(key); setSelectedModel(null); }}
                  style={{
                    padding: "20px 24px",
                    background: selectedProvider === key ? "#0F0F1A" : "#0C0C18",
                    border: `1px solid ${selectedProvider === key ? p.color : "#1E1E2E"}`,
                    borderRadius: 10,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {selectedProvider === key && (
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: p.color }} />
                  )}
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, color: selectedProvider === key ? p.color : "#888" }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#444" }}>{p.models.length} models available</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Model */}
        {step === 3 && provider && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>Choose a <span style={{ color: provider.color }}>{provider.name}</span> model.</p>
            <p style={{ color: "#333", fontSize: 11, marginBottom: 32 }}>Costs are per million tokens via AWS Bedrock.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {provider.models.map(m => (
                <div
                  key={m.id}
                  className="card-hover"
                  onClick={() => setSelectedModel(m.id)}
                  style={{
                    padding: "18px 24px",
                    background: selectedModel === m.id ? "#0F0F1A" : "#0C0C18",
                    border: `1px solid ${selectedModel === m.id ? provider.color : "#1E1E2E"}`,
                    borderRadius: 10,
                    display: "flex", alignItems: "center", gap: 20,
                    position: "relative", overflow: "hidden",
                  }}
                >
                  {selectedModel === m.id && (
                    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: provider.color }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, color: selectedModel === m.id ? "#fff" : "#aaa" }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: "#555" }}>{m.desc}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 11, color: "#4AFF91", fontWeight: 500 }}>${m.inputCost}/M in</div>
                    <div style={{ fontSize: 11, color: "#FF8C4A", fontWeight: 500 }}>${m.outputCost}/M out</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: VM */}
        {step === 4 && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 8 }}>Choose your AWS EC2 instance size.</p>
            <p style={{ color: "#333", fontSize: 11, marginBottom: 32 }}>This is your dedicated cloud sandbox. You can upgrade later.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {VM_SIZES.map(v => (
                <div
                  key={v.id}
                  className="card-hover"
                  onClick={() => setSelectedVM(v.id)}
                  style={{
                    padding: "14px 24px",
                    background: selectedVM === v.id ? "#0F0F1A" : "#0C0C18",
                    border: `1px solid ${selectedVM === v.id ? "#A78BFF" : "#1E1E2E"}`,
                    borderRadius: 10,
                    display: "flex", alignItems: "center", gap: 16,
                    position: "relative",
                  }}
                >
                  {selectedVM === v.id && (
                    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "#A78BFF" }} />
                  )}
                  <code style={{ fontSize: 13, color: selectedVM === v.id ? "#A78BFF" : "#666", minWidth: 100, fontWeight: 600 }}>{v.label}</code>
                  <div style={{ display: "flex", gap: 16, flex: 1 }}>
                    <span style={{ fontSize: 11, color: "#555" }}>{v.cpu} vCPU</span>
                    <span style={{ fontSize: 11, color: "#555" }}>{v.ram}GB RAM</span>
                    <span style={{ fontSize: 11, color: "#555" }}>{v.storage}GB SSD</span>
                  </div>
                  {v.badge && (
                    <span style={{ fontSize: 10, padding: "2px 8px", background: "#1A1A2E", border: "1px solid #2A2A4E", borderRadius: 4, color: "#A78BFF", letterSpacing: 1 }}>
                      {v.badge}
                    </span>
                  )}
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: selectedVM === v.id ? "#fff" : "#888" }}>${v.monthlyCost.toFixed(2)}<span style={{ fontSize: 10, color: "#444", fontWeight: 400 }}>/mo</span></div>
                    <div style={{ fontSize: 10, color: "#333" }}>${v.costPerHour}/hr</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Cost Estimator */}
        {step === 5 && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 32 }}>
              Estimate your monthly cost based on project size and usage.
            </p>

            {/* Code size */}
            <div style={{ marginBottom: 32 }}>
              <label style={{ fontSize: 11, color: "#888", letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 16 }}>
                Project Code Size
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {CODE_SIZES.map(s => (
                  <div
                    key={s.id}
                    className="card-hover"
                    onClick={() => setCodeSize(s.id)}
                    style={{
                      flex: 1, padding: "16px 8px", textAlign: "center",
                      background: codeSize === s.id ? "#0F0F1A" : "#0C0C18",
                      border: `1px solid ${codeSize === s.id ? "#4AFF91" : "#1E1E2E"}`,
                      borderRadius: 10, cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: 18, marginBottom: 6, color: codeSize === s.id ? "#4AFF91" : "#333" }}>{s.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: codeSize === s.id ? "#fff" : "#666" }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: "#444", marginTop: 4 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sessions per month */}
            <div style={{ marginBottom: 32 }}>
              <label style={{ fontSize: 11, color: "#888", letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 16 }}>
                Agent Sessions Per Month: <span style={{ color: "#fff" }}>{sessionsPerMonth}</span>
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {SESSIONS_OPTIONS.map(n => (
                  <div
                    key={n}
                    className="card-hover"
                    onClick={() => setSessionsPerMonth(n)}
                    style={{
                      padding: "8px 18px",
                      background: sessionsPerMonth === n ? "#0F0F1A" : "#0C0C18",
                      border: `1px solid ${sessionsPerMonth === n ? "#FF8C4A" : "#1E1E2E"}`,
                      borderRadius: 6, cursor: "pointer", fontSize: 13,
                      color: sessionsPerMonth === n ? "#FF8C4A" : "#555",
                      fontWeight: sessionsPerMonth === n ? 600 : 400,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>

            {/* Cost breakdown */}
            {model && vm && size && (
              <div style={{ background: "#0C0C18", border: "1px solid #1E1E2E", borderRadius: 12, padding: 28 }}>
                <div style={{ fontSize: 11, color: "#666", letterSpacing: 2, textTransform: "uppercase", marginBottom: 24 }}>
                  Cost Breakdown · Monthly Estimate
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 13, color: "#888" }}>AWS EC2 · {vm.label}</div>
                      <div style={{ fontSize: 11, color: "#444" }}>{vm.cpu} vCPU · {vm.ram}GB RAM · always-on</div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#A78BFF" }}>${vm.monthlyCost.toFixed(2)}</div>
                  </div>
                  <div style={{ height: 1, background: "#1A1A2E" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 13, color: "#888" }}>AI · {model.name}</div>
                      <div style={{ fontSize: 11, color: "#444" }}>
                        ~{(inputTokensPerSession / 1000).toFixed(0)}K in + {(outputTokensPerSession / 1000).toFixed(0)}K out × {sessionsPerMonth} sessions
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#4AFF91" }}>${monthlyAICost.toFixed(2)}</div>
                  </div>
                </div>

                <div style={{ height: 1, background: "#2A2A3F", marginBottom: 20 }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 15, color: "#fff", fontWeight: 600 }}>Total Estimated Monthly</div>
                    <div style={{ fontSize: 11, color: "#444" }}>Varies with actual token usage</div>
                  </div>
                  <div>
                    <span style={{
                      fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800,
                      background: "linear-gradient(135deg, #4AFF91, #A78BFF)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>
                      ${totalMonthly.toFixed(2)}
                    </span>
                    <span style={{ fontSize: 12, color: "#444" }}>/mo</span>
                  </div>
                </div>

                {/* Cost per session */}
                <div style={{ marginTop: 20, padding: "12px 16px", background: "#0A0A0F", borderRadius: 8, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: "#555" }}>Cost per session (AI only)</span>
                  <span style={{ fontSize: 11, color: "#888" }}>${(monthlyAICost / sessionsPerMonth).toFixed(3)}</span>
                </div>

                {/* Suggested markup */}
                <div style={{ marginTop: 12, padding: "12px 16px", background: "#0A0A0F", borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: "#555", marginBottom: 8 }}>Suggested reseller pricing (3× markup):</div>
                  <div style={{ display: "flex", gap: 16 }}>
                    {[2, 3, 5].map(mult => (
                      <div key={mult} style={{ flex: 1, textAlign: "center", padding: "8px", background: "#0C0C18", borderRadius: 6 }}>
                        <div style={{ fontSize: 10, color: "#444", marginBottom: 4 }}>{mult}× markup</div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: mult === 3 ? "#4AFF91" : "#666" }}>${(totalMonthly * mult).toFixed(0)}/mo</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", maxWidth: 720, marginTop: 40 }}>
        <button
          onClick={goBack}
          disabled={step === 1}
          style={{
            padding: "12px 28px", background: "transparent",
            border: "1px solid #2A2A3F", borderRadius: 8,
            color: step === 1 ? "#2A2A3F" : "#888", cursor: step === 1 ? "default" : "pointer",
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, letterSpacing: 1,
            transition: "all 0.2s",
          }}
        >
          ← Back
        </button>

        {step < 5 ? (
          <button
            className="glow-btn"
            onClick={goNext}
            disabled={!canProceed[step - 1]}
            style={{
              padding: "12px 32px",
              background: canProceed[step - 1] ? "#fff" : "#111",
              border: `1px solid ${canProceed[step - 1] ? "#fff" : "#2A2A3F"}`,
              borderRadius: 8,
              color: canProceed[step - 1] ? "#0A0A0F" : "#333",
              cursor: canProceed[step - 1] ? "pointer" : "default",
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 13,
              fontWeight: 600, letterSpacing: 1,
            }}
          >
            Next →
          </button>
        ) : (
          <button
            className="glow-btn"
            style={{
              padding: "12px 40px",
              background: "linear-gradient(135deg, #4AFF91, #A78BFF)",
              border: "none", borderRadius: 8,
              color: "#0A0A0F", cursor: "pointer",
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 13,
              fontWeight: 700, letterSpacing: 1,
            }}
          >
            Launch Project ⚡
          </button>
        )}
      </div>

      {/* Summary bar */}
      {(selectedProvider || selectedVM) && (
        <div style={{
          marginTop: 40, width: "100%", maxWidth: 720,
          padding: "12px 20px", background: "#0C0C18",
          border: "1px solid #1A1A2E", borderRadius: 8,
          display: "flex", gap: 24, flexWrap: "wrap",
        }}>
          {projectName && <span style={{ fontSize: 11, color: "#666" }}>📁 <span style={{ color: "#888" }}>{projectName}</span></span>}
          {provider && <span style={{ fontSize: 11, color: "#666" }}>🤖 <span style={{ color: provider.color }}>{provider.name}</span></span>}
          {model && <span style={{ fontSize: 11, color: "#666" }}>⚡ <span style={{ color: "#aaa" }}>{model.name}</span></span>}
          {vm && <span style={{ fontSize: 11, color: "#666" }}>🖥 <span style={{ color: "#A78BFF" }}>{vm.label} ({vm.ram}GB)</span></span>}
          {totalMonthly > 0 && <span style={{ fontSize: 11, color: "#666" }}>💸 <span style={{ color: "#4AFF91" }}>~${totalMonthly.toFixed(2)}/mo</span></span>}
        </div>
      )}
    </div>
  );
}

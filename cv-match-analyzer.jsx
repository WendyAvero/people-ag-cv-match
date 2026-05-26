import { useState, useEffect } from "react";

const ACCENT = "#7C3AED";
const ACCENT_LIGHT = "#EDE9FE";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0D0A1A;
    color: #F0EEF8;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #0D0A1A;
    position: relative;
    overflow: hidden;
  }

  .bg-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.15;
    pointer-events: none;
    z-index: 0;
  }

  .bg-orb-1 {
    width: 500px; height: 500px;
    background: #7C3AED;
    top: -100px; right: -100px;
  }

  .bg-orb-2 {
    width: 400px; height: 400px;
    background: #4F46E5;
    bottom: -80px; left: -80px;
  }

  .container {
    max-width: 860px;
    margin: 0 auto;
    padding: 0 24px;
    position: relative;
    z-index: 1;
  }

  /* HEADER */
  .header {
    padding: 40px 0 32px;
    text-align: center;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 32px;
  }

  .logo-dot {
    width: 10px; height: 10px;
    background: #7C3AED;
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.4); opacity: 0.7; }
  }

  .logo-text {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 16px;
    letter-spacing: 0.08em;
    color: #A78BFA;
    text-transform: uppercase;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(32px, 5vw, 52px);
    line-height: 1.1;
    margin-bottom: 16px;
    background: linear-gradient(135deg, #F0EEF8 0%, #A78BFA 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-sub {
    font-size: 18px;
    color: #9CA3AF;
    font-weight: 300;
    line-height: 1.6;
    max-width: 520px;
    margin: 0 auto 12px;
  }

  .free-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(124, 58, 237, 0.15);
    border: 1px solid rgba(124, 58, 237, 0.3);
    color: #A78BFA;
    font-size: 13px;
    font-weight: 500;
    padding: 6px 16px;
    border-radius: 100px;
    margin-top: 8px;
  }

  /* STEPS */
  .steps {
    display: flex;
    justify-content: center;
    gap: 0;
    margin: 40px 0 48px;
  }

  .step {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #6B7280;
    font-weight: 500;
  }

  .step.active { color: #A78BFA; }
  .step.done { color: #7C3AED; }

  .step-num {
    width: 26px; height: 26px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    font-weight: 700;
    border: 1.5px solid currentColor;
    flex-shrink: 0;
  }

  .step.active .step-num {
    background: #7C3AED;
    border-color: #7C3AED;
    color: white;
  }

  .step.done .step-num {
    background: #7C3AED;
    border-color: #7C3AED;
    color: white;
  }

  .step-divider {
    width: 40px;
    height: 1px;
    background: #374151;
    margin: 0 8px;
    align-self: center;
    flex-shrink: 0;
  }

  /* CARDS */
  .card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 32px;
    margin-bottom: 20px;
    backdrop-filter: blur(10px);
    transition: border-color 0.2s;
  }

  .card:focus-within {
    border-color: rgba(124, 58, 237, 0.4);
  }

  .card-label {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7C3AED;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    color: #F0EEF8;
    margin-bottom: 8px;
  }

  .card-hint {
    font-size: 13px;
    color: #6B7280;
    margin-bottom: 20px;
    font-weight: 300;
  }

  textarea {
    width: 100%;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 16px;
    color: #F0EEF8;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    line-height: 1.6;
    resize: vertical;
    transition: border-color 0.2s, background 0.2s;
    outline: none;
  }

  textarea:focus {
    border-color: rgba(124, 58, 237, 0.5);
    background: rgba(124, 58, 237, 0.05);
  }

  textarea::placeholder { color: #4B5563; }

  /* ANALYZE BUTTON */
  .analyze-btn {
    width: 100%;
    padding: 20px;
    background: linear-gradient(135deg, #7C3AED, #4F46E5);
    border: none;
    border-radius: 16px;
    color: white;
    font-family: 'Syne', sans-serif;
    font-size: 17px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
    margin-top: 8px;
  }

  .analyze-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .analyze-btn:hover::before { opacity: 1; }
  .analyze-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 30px rgba(124, 58, 237, 0.4); }
  .analyze-btn:active { transform: translateY(0); }
  .analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }

  /* LOADING */
  .loading-card {
    text-align: center;
    padding: 60px 32px;
  }

  .loading-spinner {
    width: 48px; height: 48px;
    border: 3px solid rgba(124, 58, 237, 0.2);
    border-top-color: #7C3AED;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 24px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .loading-text {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 600;
    color: #A78BFA;
    margin-bottom: 8px;
  }

  .loading-sub {
    font-size: 14px;
    color: #6B7280;
    font-weight: 300;
  }

  /* SCORE */
  .score-section {
    text-align: center;
    padding: 40px 32px 32px;
    position: relative;
  }

  .score-ring-wrap {
    position: relative;
    width: 160px; height: 160px;
    margin: 0 auto 24px;
  }

  .score-ring {
    transform: rotate(-90deg);
  }

  .score-ring-bg {
    fill: none;
    stroke: rgba(255,255,255,0.06);
    stroke-width: 8;
  }

  .score-ring-fill {
    fill: none;
    stroke-width: 8;
    stroke-linecap: round;
    transition: stroke-dashoffset 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .score-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .score-number {
    font-family: 'Syne', sans-serif;
    font-size: 42px;
    font-weight: 800;
    line-height: 1;
  }

  .score-label {
    font-size: 12px;
    color: #6B7280;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-top: 4px;
  }

  .score-verdict {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .score-desc {
    font-size: 15px;
    color: #9CA3AF;
    font-weight: 300;
    line-height: 1.6;
    max-width: 480px;
    margin: 0 auto;
  }

  /* ANALYSIS SECTIONS */
  .analysis-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 20px;
  }

  @media (max-width: 600px) {
    .analysis-grid { grid-template-columns: 1fr; }
  }

  .analysis-block {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 24px;
  }

  .analysis-block-title {
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .analysis-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 10px;
    font-size: 14px;
    color: #D1D5DB;
    font-weight: 300;
    line-height: 1.5;
  }

  .analysis-item:last-child { margin-bottom: 0; }

  .item-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    margin-top: 6px;
    flex-shrink: 0;
  }

  /* UPSELL */
  .upsell-card {
    background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(79, 70, 229, 0.1));
    border: 1px solid rgba(124, 58, 237, 0.3);
    border-radius: 20px;
    padding: 36px 32px;
    text-align: center;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
  }

  .upsell-card::before {
    content: '';
    position: absolute;
    top: -50%; left: -50%;
    width: 200%; height: 200%;
    background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 60%);
    pointer-events: none;
  }

  .upsell-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(124, 58, 237, 0.2);
    border: 1px solid rgba(124, 58, 237, 0.4);
    color: #A78BFA;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 5px 14px;
    border-radius: 100px;
    margin-bottom: 20px;
  }

  .upsell-title {
    font-family: 'Syne', sans-serif;
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 12px;
    background: linear-gradient(135deg, #F0EEF8, #A78BFA);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .upsell-desc {
    font-size: 15px;
    color: #9CA3AF;
    font-weight: 300;
    line-height: 1.6;
    max-width: 460px;
    margin: 0 auto 28px;
  }

  .upsell-features {
    display: flex;
    justify-content: center;
    gap: 24px;
    flex-wrap: wrap;
    margin-bottom: 28px;
  }

  .upsell-feature {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #D1D5DB;
    font-weight: 400;
  }

  .upsell-price {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    color: #6B7280;
    margin-bottom: 16px;
    font-weight: 400;
  }

  .upsell-price span {
    font-size: 28px;
    font-weight: 800;
    color: #A78BFA;
  }

  .upsell-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 16px 36px;
    background: linear-gradient(135deg, #7C3AED, #4F46E5);
    border: none;
    border-radius: 12px;
    color: white;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }

  .upsell-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(124, 58, 237, 0.5);
  }

  .advisory-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 24px 28px;
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 48px;
  }

  .advisory-icon {
    width: 48px; height: 48px;
    background: rgba(124, 58, 237, 0.15);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }

  .advisory-text { flex: 1; }

  .advisory-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 4px;
  }

  .advisory-desc {
    font-size: 13px;
    color: #6B7280;
    font-weight: 300;
    line-height: 1.5;
  }

  .advisory-price {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 800;
    color: #A78BFA;
    white-space: nowrap;
  }

  .reset-btn {
    width: 100%;
    padding: 14px;
    background: transparent;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    color: #6B7280;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    margin-bottom: 48px;
  }

  .reset-btn:hover {
    border-color: rgba(255,255,255,0.2);
    color: #9CA3AF;
  }

  /* FOOTER */
  .footer {
    text-align: center;
    padding: 24px 0 40px;
    border-top: 1px solid rgba(255,255,255,0.06);
    font-size: 13px;
    color: #374151;
    font-weight: 300;
  }

  .footer a {
    color: #7C3AED;
    text-decoration: none;
  }

  .footer a:hover { text-decoration: underline; }
`;

function ScoreRing({ score }) {
  const radius = 66;
  const circumference = 2 * Math.PI * radius;
  const color = score >= 75 ? "#10B981" : score >= 50 ? "#F59E0B" : "#EF4444";
  const gradient = score >= 75
    ? ["#10B981", "#34D399"]
    : score >= 50
    ? ["#F59E0B", "#FCD34D"]
    : ["#EF4444", "#F87171"];

  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="score-ring-wrap">
      <svg width="160" height="160" className="score-ring" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradient[0]} />
            <stop offset="100%" stopColor={gradient[1]} />
          </linearGradient>
        </defs>
        <circle className="score-ring-bg" cx="80" cy="80" r={radius} />
        <circle
          className="score-ring-fill"
          cx="80" cy="80" r={radius}
          stroke="url(#scoreGrad)"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="score-center">
        <div className="score-number" style={{ color }}>{score}%</div>
        <div className="score-label">Match</div>
      </div>
    </div>
  );
}

export default function CVMatchApp() {
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const [animScore, setAnimScore] = useState(0);

  useEffect(() => {
    if (result) {
      setAnimScore(0);
      const target = result.score;
      const duration = 1200;
      const start = Date.now();
      const timer = setInterval(() => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimScore(Math.round(eased * target));
        if (progress >= 1) clearInterval(timer);
      }, 16);
      return () => clearInterval(timer);
    }
  }, [result]);

  const analyze = async () => {
    if (!cv.trim() || !jd.trim()) {
      setError("Por favor completá los dos campos antes de analizar.");
      return;
    }
    setError("");
    setLoading(true);
    setStep(2);

    try {
      const prompt = `Sos una experta en reclutamiento y selección de personal con más de 9 años de experiencia. 
Analizá el siguiente CV versus la descripción de puesto y devolvé SOLO un JSON válido con esta estructura exacta, sin texto adicional:

{
  "score": número entre 0 y 100,
  "verdict": "texto corto (máx 6 palabras) que describe el nivel de match",
  "description": "1-2 oraciones explicando el nivel de match general",
  "fortalezas": ["fortaleza 1", "fortaleza 2", "fortaleza 3", "fortaleza 4"],
  "brechas": ["brecha 1", "brecha 2", "brecha 3"],
  "palabras_clave_faltantes": ["keyword1", "keyword2", "keyword3", "keyword4"],
  "recomendacion_rapida": "1 consejo concreto y accionable para mejorar el CV para esta posición específica"
}

CV DEL CANDIDATO:
${cv}

DESCRIPCIÓN DEL PUESTO:
${jd}`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });

      const data = await response.json();
      const text = data.content[0].text.trim();
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setStep(3);
    } catch (e) {
      setError("Hubo un error al analizar. Intentá de nuevo.");
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setCv("");
    setJd("");
    setStep(1);
    setError("");
  };

  const scoreColor = result
    ? result.score >= 75 ? "#10B981" : result.score >= 50 ? "#F59E0B" : "#EF4444"
    : "#7C3AED";

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />

        <div className="container">
          {/* HEADER */}
          <div className="header">
            <div className="logo">
              <div className="logo-dot" />
              <span className="logo-text">People AG</span>
            </div>
            <h1 className="hero-title">
              ¿Tu CV matchea<br />con el puesto?
            </h1>
            <p className="hero-sub">
              Analizamos tu CV contra la descripción del puesto y te decimos exactamente dónde estás parado — gratis.
            </p>
            <div className="free-badge">
              ✦ Análisis 100% gratuito · Resultado en segundos
            </div>
          </div>

          {/* STEPS */}
          <div className="steps">
            <div className={`step ${step >= 1 ? (step > 1 ? "done" : "active") : ""}`}>
              <div className="step-num">{step > 1 ? "✓" : "1"}</div>
              <span>Subí tu info</span>
            </div>
            <div className="step-divider" />
            <div className={`step ${step >= 2 ? (step > 2 ? "done" : "active") : ""}`}>
              <div className="step-num">{step > 2 ? "✓" : "2"}</div>
              <span>Analizamos</span>
            </div>
            <div className="step-divider" />
            <div className={`step ${step >= 3 ? "active" : ""}`}>
              <div className="step-num">3</div>
              <span>Resultado</span>
            </div>
          </div>

          {/* FORM */}
          {!loading && !result && (
            <>
              <div className="card">
                <div className="card-label">⟨ 01 ⟩ Tu CV</div>
                <div className="card-title">Pegá el contenido de tu CV</div>
                <div className="card-hint">Copiá el texto completo de tu CV actual</div>
                <textarea
                  rows={8}
                  placeholder="Pegá aquí el contenido de tu CV — experiencia, habilidades, educación..."
                  value={cv}
                  onChange={e => setCv(e.target.value)}
                />
              </div>

              <div className="card">
                <div className="card-label">⟨ 02 ⟩ El puesto</div>
                <div className="card-title">Pegá la descripción del puesto</div>
                <div className="card-hint">Copiá la oferta laboral a la que querés aplicar</div>
                <textarea
                  rows={8}
                  placeholder="Pegá aquí la descripción completa del puesto — requisitos, responsabilidades, beneficios..."
                  value={jd}
                  onChange={e => setJd(e.target.value)}
                />
              </div>

              {error && (
                <div style={{ color: "#F87171", fontSize: 14, marginBottom: 16, textAlign: "center" }}>
                  {error}
                </div>
              )}

              <button
                className="analyze-btn"
                onClick={analyze}
                disabled={!cv.trim() || !jd.trim()}
              >
                Analizar mi CV gratis →
              </button>
            </>
          )}

          {/* LOADING */}
          {loading && (
            <div className="card loading-card">
              <div className="loading-spinner" />
              <div className="loading-text">Analizando tu perfil...</div>
              <div className="loading-sub">Comparando competencias, keywords y experiencia</div>
            </div>
          )}

          {/* RESULTS */}
          {result && (
            <>
              {/* Score */}
              <div className="card score-section">
                <ScoreRing score={animScore} />
                <div className="score-verdict" style={{ color: scoreColor }}>
                  {result.verdict}
                </div>
                <p className="score-desc">{result.description}</p>
              </div>

              {/* Analysis grid */}
              <div className="analysis-grid">
                <div className="analysis-block">
                  <div className="analysis-block-title" style={{ color: "#10B981" }}>
                    <span>✦</span> Lo que suma
                  </div>
                  {result.fortalezas.map((f, i) => (
                    <div className="analysis-item" key={i}>
                      <div className="item-dot" style={{ background: "#10B981" }} />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="analysis-block">
                  <div className="analysis-block-title" style={{ color: "#F59E0B" }}>
                    <span>◈</span> Lo que falta
                  </div>
                  {result.brechas.map((b, i) => (
                    <div className="analysis-item" key={i}>
                      <div className="item-dot" style={{ background: "#F59E0B" }} />
                      {b}
                    </div>
                  ))}
                </div>
              </div>

              {/* Keywords */}
              <div className="card">
                <div className="card-label" style={{ color: "#EF4444" }}>⟨ Keywords ⟩ Palabras clave ausentes en tu CV</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                  {result.palabras_clave_faltantes.map((k, i) => (
                    <span key={i} style={{
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      color: "#F87171",
                      padding: "6px 14px",
                      borderRadius: 100,
                      fontSize: 13,
                      fontWeight: 500
                    }}>
                      {k}
                    </span>
                  ))}
                </div>
                <div style={{
                  background: "rgba(124,58,237,0.08)",
                  border: "1px solid rgba(124,58,237,0.2)",
                  borderRadius: 12,
                  padding: "16px 20px",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start"
                }}>
                  <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
                  <div>
                    <div style={{ fontSize: 12, color: "#A78BFA", fontWeight: 600, marginBottom: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>Acción inmediata</div>
                    <div style={{ fontSize: 14, color: "#D1D5DB", fontWeight: 300, lineHeight: 1.6 }}>{result.recomendacion_rapida}</div>
                  </div>
                </div>
              </div>

              {/* UPSELL */}
              <div className="upsell-card">
                <div className="upsell-tag">✦ Siguiente paso</div>
                <div className="upsell-title">CV optimizado que genera entrevistas</div>
                <p className="upsell-desc">
                  Reescribimos tu CV con las keywords correctas, estructura ATS-friendly y foco en los roles reales del mercado. Entrega en 48hs.
                </p>
                <div className="upsell-features">
                  <div className="upsell-feature">✓ Revisión integral</div>
                  <div className="upsell-feature">✓ Optimización ATS</div>
                  <div className="upsell-feature">✓ Keywords del mercado</div>
                  <div className="upsell-feature">✓ Entrega en 48hs</div>
                </div>
                <div className="upsell-price">por solo <span>$40.000</span> ARS</div>
                <a
                  href="https://wa.me/5491165611604?text=Hola%20Wendy!%20Hice%20el%20análisis%20de%20match%20en%20People%20AG%20y%20me%20interesa%20el%20CV%20optimizado."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="upsell-btn"
                >
                  Quiero mi CV optimizado →
                </a>
              </div>

              {/* Advisory upsell */}
              <div className="advisory-card">
                <div className="advisory-icon">🧭</div>
                <div className="advisory-text">
                  <div className="advisory-title">¿Necesitás más que un CV?</div>
                  <div className="advisory-desc">Asesoría estratégica 1:1 — objetivo profesional, estrategia de búsqueda y próximos pasos accionables.</div>
                </div>
                <div className="advisory-price">$60.000</div>
              </div>

              <button className="reset-btn" onClick={reset}>
                ← Analizar otro CV
              </button>
            </>
          )}

          {/* FOOTER */}
          <div className="footer">
            © 2025 People AG Consultora · Wendy Avero ·{" "}
            <a href="https://www.linkedin.com/company/people-ag" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

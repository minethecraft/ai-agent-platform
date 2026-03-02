import Link from 'next/link'
export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#0A0A0F', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: "'IBM Plex Mono', monospace", color: '#E8E8F0', gap: 32, padding: 20 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Syne:wght@800&display=swap');`}</style>
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4AFF91', boxShadow: '0 0 8px #4AFF91' }} />
          <span style={{ fontSize: 11, color: '#4AFF91', letterSpacing: 3 }}>ONLINE</span>
        </div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 52, fontWeight: 800, margin: '0 0 16px', letterSpacing: -2 }}>AI Agent Platform</h1>
        <p style={{ color: '#555', fontSize: 14, margin: 0 }}>Claude · GPT · Gemini · Llama · DeepSeek — in your own cloud VM</p>
      </div>
      <Link href="/new-project" style={{ padding: '14px 40px', background: '#fff', borderRadius: 8, color: '#0A0A0F', textDecoration: 'none', fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>New Project →</Link>
    </main>
  )
}

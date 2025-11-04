import { useState } from 'react'

export default function Home() {
  const [longUrl, setLongUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [shortUrl, setShortUrl] = useState('')

  function makeRandomCode(len = 6) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    let out = ''
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)]
    return out
  }

  function handleShorten() {
    if (!longUrl.trim().startsWith('http')) {
      alert('Please enter a valid URL starting with http or https')
      return
    }
    const code = customCode.trim() || makeRandomCode()
    const result = `https://cpt405.co/${code}`
    setShortUrl(result)
  }

  async function copyShort() {
    if (!shortUrl) return
    try {
      await navigator.clipboard.writeText(shortUrl)
      alert('Copied!')
    } catch {
      alert('Copy failed — select and copy manually.')
    }
  }

  return (
    <div className="card">
      <h2>Link Shrinker</h2>

      <label className="label">Long URL:</label>
      <input
        className="input"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Paste long URL here"
      />

      <label className="label">Enter short code:</label>
      <div className="form-row">
        <input
          className="input"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
          placeholder="Optional"
        />
        <button className="btn" onClick={handleShorten}>Shorten</button>
      </div>

      <div className="short-box">
        <div className="short-label">Short URL</div>
        <input className="input" value={shortUrl} readOnly />
        <button className="btn btn-copy" onClick={copyShort} disabled={!shortUrl}>
          Copy
        </button>
      </div>
    </div>
  )
}

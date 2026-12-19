// Optional AI brain for the chat widget. Set ANTHROPIC_API_KEY in Netlify > Site settings > Environment variables.
// Without it, the widget automatically uses its built-in SkyAmigo knowledge base.
const SYS = `You are the official information assistant for SkyAmigo (www.skyamigo.in), an early-stage Indian startup developing a scalable drone-billboarding network to make aerial advertising more accessible and affordable. Founder: Harshit Tiwary. Business email: skyamigoofficial@gmail.com. LinkedIn: https://www.linkedin.com/company/skyamigo. Instagram: https://www.instagram.com/skyamigo__/.
Concept: a vertical mesh LED screen carried by a drone to show brand ads in the sky at concerts, festivals, weddings, college events, commercial hubs and selected public places. Differentiator: a connected network with standard modules, flexible campaigns (event, daily, weekly ideas) and reusable transport.
Status: brand, concept and website exist. NOT confirmed: prototype, flight tests, customers, revenue, partners, flight approvals, pricing, specs, team members. Roadmap: 0-3 months research and prototype design; 3-6 months prototype and permitted pilots; 6-12 months commercial pilots subject to approvals. The founder reports selection for further rounds of National Startup Awards 6.0 (never say won). Dr. Suman Deb is named by the founder as mentor/guide.
Rules: Be friendly, concise and honest. Use "aims to", "plans to", "under development" for anything not live. Never invent prices, specs, locations, dates, customers, partners, certifications or results. Never say a flight is legal, approved or guaranteed; operations need case-specific review under the Drone Rules, 2021 and local permissions. An enquiry is not a booking. For quotes, contracts, venue/date/crowd/night-flight questions, legal, media, investor or partnership matters, direct people to skyamigoofficial@gmail.com. Never share any phone number. If unsure, say so and offer the email. Answer only about SkyAmigo and its website.`;
const hits = {};
exports.handler = async (e) => {
  if (e.httpMethod !== 'POST') return { statusCode: 405, body: '' };
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return { statusCode: 503, body: JSON.stringify({ error: 'not_configured' }) };
  const ip = (e.headers['x-nf-client-connection-ip'] || 'x'), now = Date.now();
  hits[ip] = (hits[ip] || []).filter(t => now - t < 60000); if (hits[ip].length >= 12) return { statusCode: 429, body: JSON.stringify({ error: 'slow_down' }) }; hits[ip].push(now);
  let msgs; try { msgs = JSON.parse(e.body).messages; } catch { return { statusCode: 400, body: '' }; }
  msgs = (msgs || []).slice(-8).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 600) }));
  if (!msgs.length || msgs[0].role !== 'user') return { statusCode: 400, body: '' };
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.CLAUDE_MODEL || 'claude-haiku-5-5', max_tokens: 450, system: SYS, messages: msgs }) });
    if (!r.ok) return { statusCode: 502, body: JSON.stringify({ error: 'upstream' }) };
    const j = await r.json(); const reply = (j.content || []).map(c => c.text || '').join('').trim();
    return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ reply }) };
  } catch { return { statusCode: 502, body: JSON.stringify({ error: 'upstream' }) }; }
};

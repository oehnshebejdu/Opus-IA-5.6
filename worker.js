const P = {
  gemini: ['https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', 'GEMINI_API_KEY', 'gemini-3.8-flash'],
  'gemini-lite': ['https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', 'GEMINI_API_KEY', 'gemini-3.5-flash-lite'],
  groq: ['https://api.groq.com/openai/v1/chat/completions', 'GROQ_API_KEY', 'openai/gpt-oss-120b'],
  router: ['https://openrouter.ai/api/v1/chat/completions', 'OPENROUTER_API_KEY', 'openrouter/free'],
};
const SYSTEM = 'Você é o Opus AI 5.6, um assistente. Responda no idioma do usuário, com cuidado e detalhes, raciocinando antes de concluir. Você usa modelos de terceiros e não é o Claude. Se perguntarem o modelo, diga: ';

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || 'null',
      'Access-Control-Allow-Headers': 'Content-Type, x-senha',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    };
    const fail = (msg, status) => new Response(msg, { status, headers: cors });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || new URL(req.url).pathname !== '/chat') return fail('Opus AI: backend no ar', 404);
    if (!env.APP_PASSWORD || req.headers.get('x-senha') !== env.APP_PASSWORD) return fail('Senha incorreta', 401);
    let body;
    try { body = await req.json(); } catch { return fail('Pedido inválido', 400); }
    const p = P[body.model];
    if (!p || !Array.isArray(body.messages)) return fail('Modelo ou mensagens inválidos', 400);
    const [url, secret, model] = p;
    if (!env[secret]) return fail('Falta configurar ' + secret, 500);
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env[secret] },
      body: JSON.stringify({ model, stream: true, messages: [{ role: 'system', content: SYSTEM + model }, ...body.messages] }),
    });
    return new Response(r.body, { status: r.status, headers: { ...cors, 'Content-Type': r.headers.get('Content-Type') || 'text/plain' } });
  },
};

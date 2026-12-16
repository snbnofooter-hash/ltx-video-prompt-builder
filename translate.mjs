export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { "Content-Type": "application/json" } });
  }
  const authKey = process.env.DEEPL_AUTH_KEY;
  if (!authKey) {
    return new Response(JSON.stringify({ error: "DEEPL_AUTH_KEY がNetlify Functionsに設定されていません" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
  let body;
  try { body = await request.json(); } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
  const texts = body?.texts;
  if (!Array.isArray(texts) || texts.length < 1 || texts.length > 50 || texts.some(t => typeof t !== "string" || !t.trim() || t.length > 5000)) {
    return new Response(JSON.stringify({ error: "翻訳テキストは1〜50件、各5000文字以内で指定してください" }), { status: 400, headers: { "Content-Type": "application/json" } });
  }
  const endpoint = authKey.endsWith(":fx") ? "https://api-free.deepl.com/v2/translate" : "https://api.deepl.com/v2/translate";
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Authorization": `DeepL-Auth-Key ${authKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text: texts, source_lang: "JA", target_lang: "EN-US" })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: data?.message || `DeepL API error (${upstream.status})` }), { status: upstream.status, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ translations: (data.translations || []).map(x => x.text) }), { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
  } catch {
    return new Response(JSON.stringify({ error: "DeepLへの接続に失敗しました" }), { status: 502, headers: { "Content-Type": "application/json" } });
  }
};

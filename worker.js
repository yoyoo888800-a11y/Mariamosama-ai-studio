export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    try {
      const { prompt } = await request.json();
      const base = "https://" + "generativelanguage" + ".
      const path = "/v1beta/models/gemini-2.5-flash:generateContent?key=";
      const url = base + path + env.GEMINI_API_KEY;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: Array.of({ parts: Array.of({ text: prompt }) })
        })
      });

      const data = await res.json();

      if (data.error) {
        return new Response(JSON.stringify({ reply: "خطأ من جوجل: " + data.error.message }), { headers: cors });
      }

      const reply = data.candidates.at(0).content.parts.at(0).text;
      return new Response(JSON.stringify({ reply }), { headers: cors });

    } catch (err) {
      return new Response(JSON.stringify({ reply: "خطأ برمجي: " + err.message }), { headers: cors });
    }
  }
};

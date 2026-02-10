const axios = require("axios");

exports.askAI = async (question) => {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: "Reply with only ONE word No articles. No explanation."
          },
          {
            role: "user",
            content: question
          }
        ],
        max_tokens: 5
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const text = response.data.choices[0].message.content.trim();

    return text;
  } catch (err) {
    console.error("GROQ ERROR:", err.response?.data || err.message);
    return "Unknown";
  }
};

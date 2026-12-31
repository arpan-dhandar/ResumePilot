
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

async function invokeGeminiAi() {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: "Hello Gemini! Explain what an interview is."
    });

    return response.text;
}

module.exports = invokeGeminiAi;

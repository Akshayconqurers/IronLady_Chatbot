import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import OpenAI from "openai";

dotenv.config();

console.log("Loaded API key?", process.env.OPENAI_API_KEY ? "✅ Yes" : "❌ No");


const app = express()
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});


const faqData = {
  programs: "Iron Lady offers leadership programs in confidence, career growth, executive presence, and entrepreneurship.",
  duration: "Programs usually last 8–12 weeks depending on track.",
  mode: "Most sessions are online, with occasional offline workshops.",
  certificate: "Yes, certificates are provided upon completion.",
  mentors: "Mentors are industry leaders, career coaches, and corporate trainers."
};

function faqLookup(query){
    const q = query.toLowerCase();
     if (q.includes("program")) return faqData.programs;
  if (q.includes("duration")) return faqData.duration;
  if (q.includes("online") || q.includes("offline")) return faqData.mode;
  if (q.includes("certificate")) return faqData.certificate;
  if (q.includes("mentor") || q.includes("coach")) return faqData.mentors;
  return null;
}

app.post("/chat", async (req, res) => {
    const message = req.body.message || "";

    const faq = faqLookup(message);
    if (faq) return res.json({ reply: faq, source: "faq" });

    try {
        const completion = await client.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "You are a chatbot that answers FAQs about Iron Lady leadership programs." },
                { role: "user", content: message }
            ],
        });

        const reply = completion.choices[0].message.content;
        res.json({ reply, source: "openai" });
    } catch (err) {
    console.error("OpenAI API error:", err.response?.data || err.message || err);
    res.json({ reply: "Sorry, something went wrong. Try again.", source: "error" });
}

});

app.get("/", (req, res) => {
  res.send("✅ Iron Lady Chatbot backend is running! Use POST /chat to interact.");
});

app.listen(port, () => {
  console.log(`✅ Backend running at http://localhost:${port}`);
});
    
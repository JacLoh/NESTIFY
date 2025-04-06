import { NextResponse } from "next/server";
import OpenAI from "openai";


const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY, 
  baseURL: "https://openrouter.ai/api/v1", 
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body.messages;

    const chatResponse = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct", //
      messages,
    });

    const reply = chatResponse.choices[0].message?.content || "No reply from AI.";
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("OpenRouter Error ", error);
    return NextResponse.json(
      { reply: "OpenRouter API error. Try again later." },
      { status: 500 }
    );
  }
}

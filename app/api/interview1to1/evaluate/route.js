import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { history = [], jobPosition, jobDesc, resumeText } = body;

    if (history.length === 0) {
      return NextResponse.json({ error: "Conversation history is empty" }, { status: 400 });
    }

    const prompt = `You are a Senior Technical Recruiter evaluating a candidate's performance in a conversational 1:1 technical mock interview.
Target Role: ${jobPosition || "Software Engineer"}

Target Job Description:
${jobDesc || "Not provided"}

Candidate's Resume / Background:
${resumeText || "Not provided"}

Please review the following interview conversation history (containing your questions and the candidate's answers):
${JSON.stringify(history)}

Generate a comprehensive evaluation report. Evaluate how well the candidate's answers match the technical skill requirements of the Target Job Description and the depth of experience stated on their Resume. You MUST respond in a valid JSON format with these exact keys:
{
  "rating": "An overall rating score out of 10 (e.g. 7.5)",
  "feedback": "A warm, constructive summary paragraph of their performance (3-4 sentences). Highlight their overall technical depth relative to the target Job Description and their communication skills.",
  "strengths": ["2-3 specific bullet points highlighting what they did well"],
  "weaknesses": ["2-3 specific, actionable bullet points highlighting areas where they need to improve or expand their knowledge to meet the job description requirements"],
  "breakdown": [
     {
       "question": "The question asked by the interviewer",
       "userAnswer": "The response given by the candidate",
       "feedback": "1-2 sentences of specific feedback for this answer",
       "score": "A score out of 10 for this specific answer"
     }
  ]
}

Never return raw markdown or code block formatting like \`\`\`json outside of the JSON payload. Just return the JSON object.`;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanedText = responseText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const jsonResult = JSON.parse(cleanedText);
    return NextResponse.json(jsonResult);
  } catch (error) {
    console.error("[POST /api/interview1to1/evaluate]", error);
    return NextResponse.json({ error: "Failed to evaluate interview performance" }, { status: 500 });
  }
}

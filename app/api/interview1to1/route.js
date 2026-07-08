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
    const { jobPosition, jobExperience, jobDesc, resumeText, history = [] } = body;

    if (!jobPosition?.trim() || !jobDesc?.trim() || !resumeText?.trim()) {
      return NextResponse.json({ error: "Job Position, Job Description, and Resume are required" }, { status: 400 });
    }

    // Current conversation log details
    const prompt = `You are a friendly and professional AI technical interviewer conducting a 1:1 job interview.
Target Role: ${jobPosition}
Experience Level: ${jobExperience || "0"} years

Target Job Description:
${jobDesc}

Candidate's Resume / Background:
${resumeText}

Instructions:
1. Conduct the interview conversationally.
2. Keep the interview to exactly 3 questions in total.
3. You MUST ask technical or behavioral questions that align with the requirements in the Target Job Description, while directly probing the skills and experiences claimed in the Candidate's Resume.
4. You MUST respond in a valid JSON format with these exact keys:
   {
     "response": "Brief, warm conversational acknowledgment of the user's last answer (1-2 sentences). For the very first turn, make this a friendly greeting and introduction.",
     "nextQuestion": "The next interview question. For the final turn after the 3rd answer, make this a warm concluding wrap-up statement.",
     "isFinished": true or false
   }
5. Never return raw markdown or code block formatting like \`\`\`json outside of the JSON payload. Just return the JSON object.

Current Interview History:
${JSON.stringify(history)}

Rules based on history:
- If history is empty (this is the start):
  - "response" MUST be a warm welcome and greeting (e.g. "Hello! Welcome to your 1:1 AI interview for the ${jobPosition} role. I'm excited to chat with you today.")
  - "nextQuestion" MUST be your first technical question targeting their resume relative to the job requirements.
  - "isFinished" MUST be false.

- If the user has answered 1 or 2 questions:
  - "response" MUST contain a brief, 1-2 sentence technical review or transition (e.g. "That's a solid explanation of React hooks. Managing side effects correctly is indeed crucial.")
  - "nextQuestion" MUST be the next technical question probing their profile or job requirements.
  - "isFinished" MUST be false.

- If the user has answered 3 questions (meaning this is the 3rd response):
  - "response" MUST contain final feedback for their last answer.
  - "nextQuestion" MUST be a warm concluding remark letting them know the interview has finished (e.g. "Thank you so much for your time today. That concludes our 1:1 interview session. You can click 'Finish' to view your performance evaluation.")
  - "isFinished" MUST be true.
`;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Clean any markdown wrapper formatting if returned by AI
    const cleanedText = responseText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const jsonResult = JSON.parse(cleanedText);
    return NextResponse.json(jsonResult);
  } catch (error) {
    console.error("[POST /api/interview1to1]", error);
    return NextResponse.json({ error: "Failed to load next question" }, { status: 500 });
  }
}

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { NextApiResponse } from "next";

export function createLLM(res: NextApiResponse) {
  return new ChatGoogleGenerativeAI({
    temperature: 0,
    model: "gemini-2.0-flash",
    streaming: true,
    callbacks: [
      {
        handleLLMNewToken(token: string) {
          res.write(token)
        },
        handleLLMEnd() {
          res.end()
        }
      },
    ]
  })
}
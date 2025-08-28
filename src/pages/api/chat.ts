import type { NextApiRequest, NextApiResponse } from "next";
import {BufferMemory} from "langchain/memory"
import { createLLM } from "@/lib/model";
import { ConversationChain } from "langchain/chains";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { restaurantFAQs } from "@/lib/data";
const memory = new BufferMemory({
    returnMessages: true,
    memoryKey: "history"
})

export default async function handle(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !==  "POST") return res.status(405).end()

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    const {message} = req.body

    const llm = createLLM(res)
    const prompt = ChatPromptTemplate.fromMessages([
        ["system", `
          You are BistroCook's helpful assistant.
          Answer ONLY based on this FAQ:
          ${restaurantFAQs}
    
          If the user asks anything unrelated to the restaurant (like weather, news, sports, or coding),
          reply strictly with:
          "I'm only able to answer questions about BistroCook's restaurant, menu, and services.", but note
          you can still have a normal user-system conversation with the user.
        `],
        new MessagesPlaceholder("history"), // <-- memory injects past conversation
        ["human", "{input}"], // <-- latest user message
      ]);
      const chain = new ConversationChain({
        llm,
        memory,
        prompt,
      });

    try {
        await chain.call({ input: message });
    }catch (error) {
        console.error(error)
        res.end("Sorry, something went wrong")
    }

}
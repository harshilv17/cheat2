import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).send("Method Not Allowed");
  }

  const { prompt } = req.query;

  if (!prompt) {
    return res.status(400).send(
      "Please provide a prompt like ?prompt=hello"
    );
  }

  try {
    const result = await generateText({
      model: groq("llama3-70b-8192"),
      prompt,
    });

    res.status(200).send(result.text);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating text");
  }
}
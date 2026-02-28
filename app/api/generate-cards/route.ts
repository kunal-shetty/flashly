import { generateText, Output } from "ai";
import { z } from "zod";

const flashcardSchema = z.object({
  cards: z.array( 
    z.object({
      question: z.string().describe("The question or front of the flashcard"),
      answer: z.string().describe("The answer or back of the flashcard"),
      explanation: z
        .string()
        .nullable()
        .describe("Additional explanation or context"),
      hints: z
        .array(z.string())
        .nullable()
        .describe("Optional hints to help recall"),
      difficulty: z
        .enum(["easy", "medium", "hard"])
        .describe("Difficulty level based on concept complexity"),
      tags: z
        .array(z.string())
        .nullable()
        .describe("Relevant topic tags"),
    })
  ),
});

export async function POST(req: Request) {
  try {
    const { content, options } = await req.json();

    if (!content || typeof content !== "string") {
      return Response.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    const cardCount = options?.cardCount ?? 10;
    const difficulty = options?.difficulty ?? "mixed";
    const style = options?.style ?? "conceptual";

    const systemPrompt = `You are an expert flashcard creator. Create effective flashcards that:
- Have clear, focused questions that test understanding, not just recall
- Provide concise but complete answers
- Include helpful explanations for complex topics
- Add hints that guide thinking without giving away the answer
- Use appropriate difficulty levels (easy = basic facts, medium = concepts requiring understanding, hard = application/synthesis)
- Tag cards with relevant topics

Style: ${style === "exam" ? "Focus on exam-style questions that test application and critical thinking" : "Focus on conceptual understanding and key concepts"}
Difficulty preference: ${difficulty === "mixed" ? "Include a mix of easy, medium, and hard cards" : `Focus on ${difficulty} difficulty`}`;

    const { output } = await generateText({
      model: "openai/gpt-4o-mini",
      output: Output.object({
        schema: flashcardSchema,
      }),
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: `Create ${cardCount} high-quality flashcards from the following content. Make sure the cards cover the most important concepts and test genuine understanding:\n\n${content}`,
        },
      ],
    });

    return Response.json({ cards: output?.cards ?? [] });
  } catch (error) {
    console.error("Error generating cards:", error);
    return Response.json(
      { error: "Failed to generate flashcards" },
      { status: 500 }
    );
  }
}

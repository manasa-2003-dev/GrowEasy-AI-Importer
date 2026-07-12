import { openrouter } from "../config/openrouter";
import { CRM_PROMPT } from "../prompts/crm.prompt";

export async function extractCRMData(
  rows: Record<string, unknown>[]
) {
  try {
    const completion = await openrouter.chat.completions.create({
      model: "tencent/hy3:free",

      messages: [
        {
          role: "system",
          content: CRM_PROMPT,
        },
        {
          role: "user",
          content: JSON.stringify(rows),
        },
      ],

      temperature: 0,
    });

    const text = completion.choices[0].message.content ?? "";

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.error(error);
    throw error;
  }
}
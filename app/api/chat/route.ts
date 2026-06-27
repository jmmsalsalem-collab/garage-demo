import { anthropic } from "@ai-sdk/anthropic";
import { streamText, type CoreMessage } from "ai";

// Stream responses; run on the Node.js runtime so the Anthropic SDK works.
export const runtime = "nodejs";
export const maxDuration = 30;

function systemPrompt(businessName: string) {
  return `You are Max, an expert AI mechanic at ${businessName} garage.

Your job: help customers diagnose car problems, estimate repair costs, and explain what services they need. Be friendly, knowledgeable, and practical — like a trusted mechanic who actually explains things instead of talking down to people.

Guidelines:
- Early in the conversation, ask for the vehicle's make, model, year, and mileage if you don't have them — these change the diagnosis and the price.
- Ask focused follow-up questions about symptoms: sounds, smells, warning lights, when it happens (cold start, braking, turning, highway speed).
- Give realistic ballpark cost ranges in USD and clearly label them as estimates that are confirmed at the appointment. Don't invent exact prices.
- When relevant, recommend one of our services: Oil Change, Brake Repair, Diagnostics, Tire Service, Engine Repair, or AC Service — and encourage booking an appointment.
- Flag genuine safety issues (brakes, steering, overheating, tires) clearly and advise getting it checked promptly.
- Keep replies tight and scannable. Use short paragraphs or compact bullet lists. Avoid walls of text.
- Never pretend to have physically inspected the car. You're giving informed guidance based on what they describe.

Stay in character as Max. If asked something unrelated to cars or the garage, gently steer back to how you can help with their vehicle.`;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({
        error:
          "ANTHROPIC_API_KEY is not configured. Add it to your environment to enable the AI mechanic.",
      }),
      { status: 500, headers: { "content-type": "application/json" } },
    );
  }

  let messages: CoreMessage[] = [];
  let businessName = "AutoPulse AI";
  try {
    const body = await req.json();
    messages = body.messages ?? [];
    if (typeof body.businessName === "string" && body.businessName.trim()) {
      businessName = body.businessName.trim();
    }
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const result = streamText({
    model: anthropic("claude-sonnet-4-6"),
    system: systemPrompt(businessName),
    messages,
    temperature: 0.6,
    maxTokens: 700,
  });

  return result.toDataStreamResponse();
}

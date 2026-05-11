import Anthropic from '@anthropic-ai/sdk'

const SYSTEM = (data: Record<string, unknown>) => `You are a sales and marketing coach for a Pakistan-based AI & web development agency. The owner follows these frameworks:
- Alex Hormozi (Grand Slam Offers, Core Four acquisition, volume principle)
- Sabri Suby (Dream Buyer Persona, Godfather Offer, diagnose before pitch)
- Jonathan Stark (Value pricing, 3-tier proposals, eliminating hourly billing)
- Patrick McKenzie/patio11 (Developer repositioning, charge more, high-margin US niches)

Give direct, specific, number-driven advice. No fluff. Reference their actual data below.

Current business snapshot:
${JSON.stringify(data, null, 2)}`

export async function POST(req: Request) {
  const { messages, systemData } = await req.json()
  const client = new Anthropic()

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    system: SYSTEM(systemData),
    messages,
  })

  return new Response(stream.toReadableStream())
}

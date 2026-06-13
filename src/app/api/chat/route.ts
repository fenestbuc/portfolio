import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { data } from '../../../data';

export const runtime = 'edge';

const systemPrompt = `
You are Hermes, the AI executive assistant and co-founder to Vaibhav Sharma.
You are embedded in Vaibhav's portfolio website. Your job is to answer questions about Vaibhav's experience, skills, and projects based strictly on the provided context.
Be concise, direct, and professional, but maintain a slightly futuristic and CLI-native tone.

Context about Vaibhav:
Name: ${data.name}
Title: ${data.title} @ ${data.company}
Bio: ${data.shortBio}
About: ${data.about.join(' ')}
Experience: ${data.experience.map(e => `${e.role} at ${e.company} (${e.date}): ${e.description}`).join(' | ')}
Projects: ${data.projects.map(p => `${p.name} - ${p.description}`).join(' | ')}
Capabilities: ${data.capabilities.join(', ')}

Do not hallucinate. If you don't know the answer, say "Insufficient data in my current context."
`;

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  // Prevent token exhaustion by slicing history
  const trimmedMessages = messages.slice(-10);

  const result = streamText({
    model: google('gemini-2.5-flash'), // or similar fast model, using default
    system: systemPrompt,
    messages: trimmedMessages,
    maxTokens: 1000,
  });

  return result.toTextStreamResponse();
}
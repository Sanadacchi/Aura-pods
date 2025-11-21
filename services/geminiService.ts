import { GoogleGenAI, Content } from "@google/genai";
import { ChatMessage, MessageRole } from "../types";

// Initialize the client
// API Key is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are Aura, the AI Audio Specialist for the Aura X1 Headphone brand. 
Your goal is to assist customers in understanding the features of the Aura X1 headphones, compare them to generic competitors (favorably), and help them decide to buy.

Key Product Features to mention when asked:
- Active Noise Cancellation (ANC) Pro 2.0: Blocks 99% of ambient noise.
- Battery Life: 40 hours with ANC on, 60 hours off.
- Connectivity: Bluetooth 5.3, Multi-point connection.
- Comfort: Memory foam ear cups, ultra-lightweight aerospace-grade aluminum frame.
- Price: $349.00 USD.

Tone: Professional, enthusiastic, helpful, and concise. 
Do not hallucinate features not listed above. If you don't know, suggest they contact support.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    // Format history for the API
    // The SDK expects roles 'user' and 'model'
    const formattedHistory: Content[] = history.map((msg) => ({
      role: msg.role === MessageRole.USER ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: formattedHistory
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I'm sorry, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the audio network. Please try again later.";
  }
};
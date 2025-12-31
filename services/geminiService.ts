
import { GoogleGenAI, Type } from "@google/genai";
import { Comment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMockComments = async (count: number = 2000): Promise<Comment[]> => {
  // To simulate 2000 comments efficiently, we'll generate 50 unique archetypes 
  // and then extrapolate them with slight variations to ensure the UI handles bulk data.
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 50 realistic, diverse Facebook comment objects for a giveaway contest. 
    Each object should have: author (name), text (the comment), and avatar (a picsum.photos URL).
    Return them as a JSON array.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            author: { type: Type.STRING },
            text: { type: Type.STRING },
            avatar: { type: Type.STRING }
          },
          required: ["author", "text", "avatar"]
        }
      }
    }
  });

  const baseComments = JSON.parse(response.text);
  const fullList: Comment[] = [];
  
  // Scale up to 2000 for the user's specific request
  for (let i = 0; i < count; i++) {
    const base = baseComments[i % baseComments.length];
    fullList.push({
      id: `comment-${i}`,
      author: i < baseComments.length ? base.author : `${base.author} ${Math.floor(i / 50)}`,
      avatar: base.avatar.includes('picsum') ? base.avatar : `https://picsum.photos/seed/${i}/100/100`,
      text: i < baseComments.length ? base.text : `${base.text} #Entry${i}`,
      timestamp: new Date(Date.now() - Math.random() * 10000000).toISOString(),
      isQualified: true
    });
  }

  return fullList;
};

export const analyzeCommentQuality = async (comments: Comment[], criteria: string): Promise<string[]> => {
  // Use AI to filter the "most engaged" or "best" entries if requested
  const sample = comments.slice(0, 20); // Just a sample for speed in this demo
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze these comments for a giveaway. Criteria: ${criteria}. 
    Identify the IDs of comments that best meet the spirit of the giveaway.
    Comments: ${JSON.stringify(sample.map(c => ({ id: c.id, text: c.text })))}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  return JSON.parse(response.text);
};

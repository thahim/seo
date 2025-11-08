
import { GoogleGenAI, Type } from "@google/genai";
import { KeywordResults } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        titleSuggestions: {
            type: Type.ARRAY,
            description: "5 creative and SEO-friendly title suggestions for the video.",
            items: { type: Type.STRING },
        },
        tags: {
            type: Type.ARRAY,
            description: "A list of 15 relevant and high-traffic tags.",
            items: { type: Type.STRING },
        },
        descriptionKeywords: {
            type: Type.ARRAY,
            description: "A list of 10 long-tail keywords to naturally weave into the video description.",
            items: { type: Type.STRING },
        },
    },
    required: ["titleSuggestions", "tags", "descriptionKeywords"],
};

export async function generateKeywords(topic: string, link?: string): Promise<KeywordResults> {
    try {
        const prompt = `
        Analyze the following YouTube video topic and generate SEO-optimized content.

        Video Topic: "${topic}"
        ${link ? `Optional Video Link for context (do not access, use for thematic context only): "${link}"` : ''}
        
        Provide 5 alternative title suggestions, 15 relevant tags, and a list of 10 long-tail keywords to include in the video description.
        Ensure the tags and keywords are a mix of broad and specific terms to maximize reach.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.7,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText);
        
        // Basic validation to ensure the structure matches KeywordResults
        if (
            !parsedResult.titleSuggestions ||
            !parsedResult.tags ||
            !parsedResult.descriptionKeywords
        ) {
            throw new Error("Invalid response structure from API.");
        }

        return parsedResult as KeywordResults;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate keywords. The API might be busy or an error occurred.");
    }
}

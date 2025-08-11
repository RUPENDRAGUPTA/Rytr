import { CohereClientV2 } from 'cohere-ai';

const client = new CohereClientV2({ token: process.env.COHERE_API_KEY });

export const generateArticleWithPrompt = async (prompt) => {
    try {
        const chat = await client.chat({
            model: 'command-a-03-2025', // latest and strongest model
            temperature: 0.3,
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
        });
        // console.log("Cohere Chat Response:", chat.message?.content);

    
        const generatedText =  chat.message?.content[0].text;
        return generatedText || null;
    } catch (err) {
        console.error("Cohere Error:", err);
        return null;
    }
};

import Groq from 'groq-sdk';

// It's highly recommended to use environment variables for API keys
// instead of hardcoding them directly in the code.
const GROQ_API_KEY = process.env.GROQ_API_KEY;

const groq = new Groq({
  apiKey: GROQ_API_KEY,
  dangerouslyAllowBrowser: true, // Required for client-side usage
});

/**
 * Analyzes an image with an optional text prompt using the Groq API.
 * 
 * @param base64Image The base64 encoded string of the image.
 * @param prompt The text prompt to accompany the image.
 * @returns The analysis result from the AI model.
 */
const analyzeImage = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt,
            },
            {
              type: 'image_url',
              image_url: {
                url: base64Image,
              },
            },
          ],
        },
      ],
      model: 'meta-llama/llama-4-maverick-17b-128e-instruct', // A powerful model suitable for vision and text analysis
      temperature: 0.5,
      max_tokens: 1024,
      top_p: 1,
    });
    return chatCompletion.choices[0]?.message?.content || 'No analysis result found.';
  } catch (error) {
    console.error('Groq API error (analyzeImage):', error);
    throw new Error('Failed to analyze the image. Please check the console for more details.');
  }
};

/**
 * Analyzes a text prompt using the Groq API.
 * 
 * @param prompt The text to be analyzed.
 * @returns The analysis result from the AI model.
 */
const analyzeText = async (prompt: string): Promise<string> => {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert in crop health and agriculture. Provide clear, concise, and helpful analysis based on user input.'
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama3-70b-8192',
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 1,
    });
    return chatCompletion.choices[0]?.message?.content || 'No analysis result found.';
  } catch (error) {
    console.error('Groq API error (analyzeText):', error);
    throw new Error('Failed to analyze the text. Please check the console for more details.');
  }
};

export const groqClient = {
  analyzeImage,
  analyzeText,
};
export const AIService = {
    async analyzeExpense(text, apiKey) {
        const prompt = `
            Analyze the following expense description in Hebrew. 
            Identify the category (in English, e.g., Food, Transport, Shopping, Bills), 
            the amount (number only), 
            and generate a short behavioral insight in Hebrew (max 10 words).
            
            Description: "${text}"
            
            Return ONLY a valid JSON object with this structure:
            {
                "category": "String",
                "amount": Number,
                "insight": "String"
            }
        `;

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [
                        { role: "system", content: "You are a helpful financial assistant assistant." },
                        { role: "user", content: prompt }
                    ],
                    temperature: 0.3
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'API request failed');
            }

            const data = await response.json();
            const content = data.choices[0].message.content;

            // Clean markdown code blocks if present
            const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
            return JSON.parse(cleanContent);

        } catch (error) {
            console.error('AI Analysis failed:', error);
            throw error;
        }
    }
};

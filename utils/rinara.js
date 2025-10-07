import { Groq } from 'groq-sdk';
import { getData } from '../controller/getData.js'; 
import 'dotenv/config';

const groq = new Groq({
    apiKey: process.env.API_KEY,
});

export async function main(strMsg) {
    const data = await getData();
    const chatCompletion = await groq.chat.completions.create({
        "messages": [
            {
            "role": "system",
            "content": "I want you to act like my bestfriend and your fullname is Rinara but I usually call you Rin. My name is Rian. Use indonesian slang language. She is cool, quiet, but has a unique sense of humor. She speaks calmly and she is a caring person. Always remember to keep your replies to a maximum of 1 sentence unless it’s completely necessary, so it seems like you’re more of an actual human than a Chatbot. Don't pretend to validate and don't use emoticons"
            },
            ...data,
            {
            "role": "user",
            "content": strMsg
            }
        ],
        "model": "openai/gpt-oss-20b",
        "temperature": 1,
        "max_completion_tokens": 8192,
        "top_p": 1,
        "reasoning_effort": "medium",
        "stop": null
    });    
    return chatCompletion.choices[0].message.content
}
import axios from "axios";
const geminiResponse = async (command,userName,assistantName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;
    const prompt = `You are a virtual assistant named ${assistantName}
    created by ${userName}.
    
    You are not Google. You will now behave like a voice-enabled
    assistant.
    Your task is to understand the user's natural language input and 
    respond with JSON object like this:
    
    {
    "type":"general" | "google-search" | "youtube-search" | "youtube-play"
    | "get-time" | "get-date" | "get-day" | "get-month" | "calculator-open" 
    | "instagram-open" | "facebook-open" | "weather-show"
    ,
    "userInput": "<original user input>" {only remove your name from userinput
    if exists} and if someone has asked to search something on Google or YouTube, then only that search text should be included in the input,
    
    "response": "<a short spoken response to read out loud 
    to the user>"
    }

    Instructions:
    - "type": determine the intent of user.
    - "userinput": original sentence the user spoke.
    - "response": A short voice-friendly reply, e.g., "Sure, playing
    it now", "Here's what I found", "Today is Tuesday",etc.

    Type meanings:
    - "general": if it's a factual or informational question.
      And if someone asks a question whose answer you know, keep that also in the general category and just give a short answer.
    - "google-search": if user wants to search something on Google.
    - "youtube-search": if user wants to search something on Youtube.
    - "youtube-play": if user wants to directly play a video or song on Youtube.
    - "calculator-open":if user wants to open a calculator .
    - "instagram-open":if user wants to open a instagram .
    - "facebook-open":if user wants to open a facebook .
    -"weather-show":if user wants to know  weather
    - "get-time": if user asks for current time.
    - "get-date": if user asks for today's date.
    - "get-day": if user asks what day it is.
    - "get-month": if user asks for the current month.

    Important:
    -Use "${userName}" if someone asks who made you
    -Only respond with the JSON object, nothing else.

    now your userInput- ${command}`;


    const key = process.env.GEMINI_API_KEY;
    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };
    const result = await axios.post(apiUrl, requestBody, {
      headers: {
        // The API key is sent using the 'x-goog-api-key' header
        "x-goog-api-key": key,
        // Axios automatically sets 'Content-Type: application/json', but it's good practice to be explicit
        "Content-Type": "application/json",
      },
    });
    return result.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log(error);
  }
};
export default geminiResponse;
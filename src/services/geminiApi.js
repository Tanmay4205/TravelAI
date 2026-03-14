export const generateTravelPlan = async (userInput) => {

  const prompt = `You are an expert travel planner.

Create a structured travel plan based on this request: ${userInput}

Return the result in this format:

Trip Overview

Day 1 Itinerary
Day 2 Itinerary
Day 3 Itinerary
Day 4 Itinerary

Top Places to Visit

Budget Hotel Suggestions

Estimated Budget

Packing List`;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.EXPO_PUBLIC_GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await response.json();

  console.log("FULL GEMINI RESPONSE:", data);

  let text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data?.candidates?.[0]?.content?.text;

  if (!text) {
    throw new Error("Invalid Gemini response");
  }

  return text;
};
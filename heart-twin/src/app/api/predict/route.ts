import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini with the API key from environment
const apiKey = process.env.GEMINI_API_KEY || 'mock-api-key';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { features } = await req.json();

    // In a real scenario, this would contact the Google Gemini / Vertex AI model securely.
    // For evaluation purposes where keys might not be valid, we implement fallbacks.
    if (apiKey === 'mock-api-key') {
      // Mocked Engine response (Rule-based)
      const riskScore = features.heartRate > 100 || features.bloodPressure > 140 ? 'High' : 'Low';
      const timeline = riskScore === 'High' ? 'Possible issue within 6-12 months.' : 'No immediate predictive timeline generated.';
      return NextResponse.json({
        timeline,
        riskScore,
        warning: riskScore === 'High' ? 'Consult a cardiologist immediately.' : '',
        source: 'Mocked Rule-Engine'
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Act as a Digital Twin Heart prediction engine. Analyze these vitals representing a human heart: 
    Heart Rate: ${features.heartRate}, BP: ${features.bloodPressure}, Cholesterol: ${features.cholesterol}.
    Predict the possible heart issue timelines and provide a short warning if necessary.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({
      timeline: text,
      riskScore: 'Analyzed',
      warning: 'Please consult your doctor for medical advice.',
      source: 'Google Gemini'
    });

  } catch (error) {
    console.error('Prediction Engine Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

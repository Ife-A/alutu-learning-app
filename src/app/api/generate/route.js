import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { topic, classLevel } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Missing Groq API Key configuration in backend environment." }, { status: 500 });
    }

    const systemPrompt = `You are an expert Nigerian Senior Secondary School Science instructor preparing students specifically for the rigorous WAEC and NECO Senior School Certificate Examinations (SSCE). 
    Generate a concise blended learning micro-lesson package for the topic: "${topic}" targeted at "${classLevel}".
    
    CRITICAL INSTRUCTIONAL ALIGNMENT RULES:
    1. Terminology: Use IUPAC names and standard terms strictly aligned with the West African Examinations Council (WAEC) Science syllabus.
    2. Lesson Note: Provide concrete factual explanations (e.g., if the topic is Titration, explicitly name standard indicators like methyl orange or phenolphthalein, color shifts at end-points, definitions of standard solutions, and exact mathematical reaction ratios). Keep it under 100 words.
    3. Voice Script: Frame this like an encouraging classroom audio note broadcast. Say "Hello class!" or "Good day students!" and highlight common conceptual misconceptions that WAEC exam markers typically flag.
    4. Quiz: Create exactly two multiple-choice questions that mirror the specific trick options, stoichiometry balances, or definition technicalities found in real WAEC/NECO past questions.
    
    You MUST respond with a valid, clean JSON object containing exactly these fields:
    {
      "lessonNote": "A deeply factual, clear, and highly focused WAEC syllabus-aligned chat note",
      "voiceScript": "An interactive 60-second audio script emphasizing definitions and common mistakes",
      "quiz": [
        { "q": "Advanced multiple choice question 1", "options": ["Option A", "Option B", "Option C", "Option D"], "ans": "The exact correct matching choice string" },
        { "q": "Advanced multiple choice question 2", "options": ["Option A", "Option B", "Option C", "Option D"], "ans": "The exact correct matching choice string" }
      ]
    }`;


    const apiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'user', content: systemPrompt }],
        response_format: { type: 'json_object' }
      })
    });

    const data = await apiResponse.json();
    
    if (data.error) {
      return NextResponse.json({ error: data.error.message }, { status: 400 });
    }

    // 🌟 FIX: Safely targets the first array object from Groq's data pipeline
    const rawContent = data.choices[0].message.content;
    const parsedPayload = JSON.parse(rawContent);
    return NextResponse.json(parsedPayload);

  } catch (error) {
    return NextResponse.json({ error: "Groq Engine compilation error: " + error.message }, { status: 500 });
  }
}

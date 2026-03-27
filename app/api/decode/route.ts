import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { DECODE_SYSTEM_PROMPT, buildDecodePrompt } from '@/lib/prompts';

export async function POST(request: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  try {
    const { jobDescription } = await request.json();

    if (!jobDescription || typeof jobDescription !== 'string') {
      return NextResponse.json(
        { error: 'Job description is required' },
        { status: 400 }
      );
    }

    if (jobDescription.trim().length < 50) {
      return NextResponse.json(
        { error: 'Job description is too short. Paste the full job listing.' },
        { status: 400 }
      );
    }

    if (jobDescription.length > 15000) {
      return NextResponse.json(
        { error: 'Job description is too long. Trim it to the essential parts.' },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: DECODE_SYSTEM_PROMPT },
        { role: 'user', content: buildDecodePrompt(jobDescription) },
      ],
      temperature: 0.3,
      max_tokens: 2000,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const analysis = JSON.parse(content);

    // Validate structure
    if (!analysis.redFlags || !analysis.corporateSpeak || !analysis.overallScore || !analysis.verdict) {
      throw new Error('Invalid analysis structure returned');
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Decode error:', error);
    
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Analysis failed. Please try again.' },
      { status: 500 }
    );
  }
}

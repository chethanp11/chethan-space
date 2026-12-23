import { NextResponse } from 'next/server';
import { saveWorkshopSubmission } from '@/lib/workshop';
import { parseWorkshopSubmission } from '@/lib/workshop-validation';

export async function POST(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return NextResponse.json({ error: 'Expected JSON.' }, { status: 415 });
  }
  if (Number(request.headers.get('content-length')) > 32768) {
    return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const submission = parseWorkshopSubmission(body);
  if (!submission) {
    return NextResponse.json({ error: 'Enter a valid name, email, and area of interest.' }, { status: 400 });
  }

  try {
    const record = await saveWorkshopSubmission(submission);
    return NextResponse.json({ id: record.id, createdAt: record.createdAt }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Submission service is temporarily unavailable. Please try again later.' },
      { status: 503 }
    );
  }
}

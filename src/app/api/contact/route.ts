import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, message } = body;

        // Here you would typically send an email or save to a database
        // For now, we'll just simulate a successful response
        console.log('Contact form submission:', { name, email, message });

        return NextResponse.json(
            { message: 'Inquiry received successfully' },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to process inquiry' },
            { status: 500 }
        );
    }
}

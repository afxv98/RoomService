import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Parse the request body
    const formData = await request.json();

    // Get the n8n webhook URL from environment variable
    const webhookUrl = process.env.n8n;

    if (!webhookUrl) {
      console.error('n8n webhook URL not found in environment variables');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Send data to n8n webhook
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: formData.fullName,
        phone: `${formData.countryCode} ${formData.phone}`,
        email: formData.email,
        country: formData.country,
        city: formData.city,
        property: formData.property,
        submittedAt: new Date().toISOString(),
        source: 'RoomService AI Website Contact Form'
      }),
    });

    if (!webhookResponse.ok) {
      throw new Error(`n8n webhook returned status ${webhookResponse.status}`);
    }

    // Return success response
    return NextResponse.json(
      { success: true, message: 'Form submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error submitting form to n8n:', error);
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    );
  }
}

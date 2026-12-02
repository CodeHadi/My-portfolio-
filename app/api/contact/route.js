import { Resend } from "resend";

export async function POST(request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");
      return Response.json({ error: "Server not configured" }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const { name, email, service, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "a.hadi4420386@gmail.com",
      replyTo: email,
      subject: `${service} inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
    });

    if (error) {
      console.error(error);
      return Response.json({ error: "Email failed" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { getResend, ADMIN_EMAIL, FROM_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, message } = body as {
      name: string;
      email: string;
      phone?: string;
      message: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Todos los campos son requeridos." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email inválido." }, { status: 400 });
    }

    // Persist to DB
    await prisma.contactMessage.create({
      data: { name, email, phone: phone || null, message },
    });

    // Email to admin
    const resend = getResend();
    await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `Nuevo mensaje de contacto — ${name}`,
      html: `
        <div style="font-family:'Inter',Arial,sans-serif;max-width:600px;margin:0 auto;background:#fff;color:#1A1A1A;padding:48px 40px;border-top:3px solid #2E7DD1;">
          <h1 style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#2E7DD1;margin:0 0 40px;">
            Bikecraft — Contacto
          </h1>
          <h2 style="font-size:24px;font-weight:300;margin:0 0 32px;color:#1A1A1A;">
            Nuevo mensaje recibido
          </h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#5AAEE8;width:90px;vertical-align:top;">Nombre</td>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;color:#1A1A1A;">${name}</td>
            </tr>
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#5AAEE8;vertical-align:top;">Email</td>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;color:#1A1A1A;">${email}</td>
            </tr>
            ${phone ? `
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#5AAEE8;vertical-align:top;">Teléfono</td>
              <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;color:#1A1A1A;">${phone}</td>
            </tr>
            ` : ""}
            <tr>
              <td style="padding:16px 0 0;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#5AAEE8;vertical-align:top;">Mensaje</td>
              <td style="padding:16px 0 0;font-size:15px;color:#1A1A1A;line-height:1.7;">${message.replace(/\n/g, "<br>")}</td>
            </tr>
          </table>
          <p style="margin:40px 0 0;font-size:11px;color:#9ca3af;">
            Responde directamente a este email para contactar a ${name}.
          </p>
        </div>
      `,
      reply_to: email,
    });

    // Confirmation to sender
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "Recibimos tu mensaje — Bikecraft",
      html: `
        <div style="font-family:'Inter',Arial,sans-serif;max-width:600px;margin:0 auto;background:#fff;color:#1A1A1A;padding:48px 40px;border-top:3px solid #2E7DD1;">
          <h1 style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#2E7DD1;margin:0 0 40px;">
            Bikecraft
          </h1>
          <h2 style="font-size:28px;font-weight:300;margin:0 0 20px;color:#1A1A1A;line-height:1.3;">
            Hola, ${name}.
          </h2>
          <p style="font-size:15px;line-height:1.8;color:#6b7280;margin:0 0 32px;font-weight:300;">
            Recibimos tu mensaje y nos pondremos en contacto contigo a la brevedad.
            Gracias por tu interés en Bikecraft.
          </p>
          <div style="border-top:1px solid #e5e7eb;padding-top:28px;margin-top:28px;">
            <p style="font-size:13px;color:#9ca3af;line-height:1.7;margin:0;">
              Tu mensaje: <span style="color:#1A1A1A;">"${message.substring(0, 120)}${message.length > 120 ? "…" : ""}"</span>
            </p>
          </div>
          <div style="margin-top:40px;padding-top:28px;border-top:1px solid #f3f4f6;">
            <p style="font-size:11px;color:#d1d5db;letter-spacing:0.05em;margin:0;">
              BIKECRAFT — Santiago, Chile<br>
              Este es un email automático.
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Mensaje enviado correctamente." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[contact/POST]", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}

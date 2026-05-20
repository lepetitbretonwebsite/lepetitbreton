import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nom, telephone, email, date, heure, couverts, message } = body;

    if (!nom || !telephone || !email || !date || !heure || !couverts) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants." },
        { status: 400 }
      );
    }

    const dateFormatted = new Date(date).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Email au gérant
    await resend.emails.send({
      from: "Le Petit Breton <onboarding@resend.dev>",
      to: process.env.RESERVATION_RECIPIENT!,
      replyTo: email,
      subject: `🥞 Nouvelle réservation — ${nom} · ${dateFormatted} à ${heure}`,
      html: `
        <!DOCTYPE html>
        <html lang="fr">
        <head><meta charset="UTF-8" /></head>
        <body style="margin:0;padding:0;background:#F6F1E7;font-family:Georgia,serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#F6F1E7;padding:40px 20px;">
            <tr><td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background:#1E2A44;border-radius:4px;overflow:hidden;max-width:600px;width:100%;">
                <tr>
                  <td style="padding:36px 40px 28px;border-bottom:1px solid rgba(255,255,255,0.1);">
                    <p style="margin:0 0 4px;color:#D6A84F;font-size:11px;letter-spacing:0.3em;text-transform:uppercase;font-family:Arial,sans-serif;">Le Petit Breton</p>
                    <h1 style="margin:0;color:#F6F1E7;font-size:26px;font-weight:normal;letter-spacing:-0.02em;">Nouvelle réservation</h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px 40px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding-bottom:24px;">
                          <p style="margin:0 0 6px;color:#D6A84F;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;font-family:Arial,sans-serif;">Client</p>
                          <p style="margin:0;color:#F6F1E7;font-size:20px;">${nom}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom:20px;">
                          <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="50%" style="padding-right:12px;">
                                <div style="background:rgba(255,255,255,0.06);border-radius:4px;padding:16px 20px;">
                                  <p style="margin:0 0 4px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Date</p>
                                  <p style="margin:0;color:#F6F1E7;font-size:16px;">${dateFormatted}</p>
                                </div>
                              </td>
                              <td width="50%" style="padding-left:12px;">
                                <div style="background:rgba(255,255,255,0.06);border-radius:4px;padding:16px 20px;">
                                  <p style="margin:0 0 4px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Heure</p>
                                  <p style="margin:0;color:#F6F1E7;font-size:16px;">${heure}</p>
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom:20px;">
                          <div style="background:rgba(214,168,79,0.15);border:1px solid rgba(214,168,79,0.3);border-radius:4px;padding:16px 20px;">
                            <p style="margin:0 0 4px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Nombre de couverts</p>
                            <p style="margin:0;color:#F6F1E7;font-size:22px;font-weight:bold;">${couverts} personne${parseInt(couverts) > 1 ? "s" : ""}</p>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom:20px;">
                          <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="50%" style="padding-right:12px;">
                                <div style="background:rgba(255,255,255,0.06);border-radius:4px;padding:16px 20px;">
                                  <p style="margin:0 0 4px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Téléphone</p>
                                  <p style="margin:0;"><a href="tel:${telephone}" style="color:#F6F1E7;font-size:15px;text-decoration:none;">${telephone}</a></p>
                                </div>
                              </td>
                              <td width="50%" style="padding-left:12px;">
                                <div style="background:rgba(255,255,255,0.06);border-radius:4px;padding:16px 20px;">
                                  <p style="margin:0 0 4px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Email</p>
                                  <p style="margin:0;"><a href="mailto:${email}" style="color:#F6F1E7;font-size:15px;text-decoration:none;word-break:break-all;">${email}</a></p>
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ${message ? `
                      <tr>
                        <td style="padding-bottom:20px;">
                          <div style="background:rgba(255,255,255,0.06);border-radius:4px;padding:16px 20px;">
                            <p style="margin:0 0 8px;color:#D6A84F;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Message</p>
                            <p style="margin:0;color:rgba(246,241,231,0.85);font-size:15px;line-height:1.6;font-style:italic;">${message}</p>
                          </div>
                        </td>
                      </tr>` : ""}
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 40px 28px;border-top:1px solid rgba(255,255,255,0.1);">
                    <p style="margin:0;color:rgba(246,241,231,0.4);font-size:12px;font-family:Arial,sans-serif;">
                      Le Petit Breton · 5 Boulevard Victor · 75015 Paris · 09 84 69 16 21
                    </p>
                  </td>
                </tr>
              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `,
    });

    // Email de confirmation au client
    await resend.emails.send({
      from: "Le Petit Breton <onboarding@resend.dev>",
      to: email,
      subject: `Votre réservation au Petit Breton — ${dateFormatted} à ${heure}`,
      html: `
        <!DOCTYPE html>
        <html lang="fr">
        <head><meta charset="UTF-8" /></head>
        <body style="margin:0;padding:0;background:#F6F1E7;font-family:Georgia,serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#F6F1E7;padding:40px 20px;">
            <tr><td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:4px;overflow:hidden;max-width:600px;width:100%;border:1px solid #E9DDC8;">
                <tr>
                  <td style="background:#1E2A44;padding:32px 40px;">
                    <p style="margin:0 0 4px;color:#D6A84F;font-size:11px;letter-spacing:0.3em;text-transform:uppercase;font-family:Arial,sans-serif;">Crêperie bretonne · Paris 15</p>
                    <h1 style="margin:0;color:#F6F1E7;font-size:24px;font-weight:normal;">Le Petit Breton</h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:36px 40px;">
                    <p style="margin:0 0 20px;color:#3B2F2F;font-size:17px;line-height:1.6;">Bonjour <strong>${nom}</strong>,</p>
                    <p style="margin:0 0 28px;color:#3B2F2F;font-size:16px;line-height:1.7;">Nous avons bien reçu votre demande de réservation. Nous vous confirmons votre table dans les plus brefs délais.</p>
                    <div style="background:#F6F1E7;border-left:3px solid #D6A84F;border-radius:2px;padding:20px 24px;margin-bottom:28px;">
                      <p style="margin:0 0 8px;color:#8B2E2E;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-family:Arial,sans-serif;">Récapitulatif</p>
                      <p style="margin:0 0 4px;color:#1C1C1C;font-size:15px;"><strong>Date :</strong> ${dateFormatted}</p>
                      <p style="margin:0 0 4px;color:#1C1C1C;font-size:15px;"><strong>Heure :</strong> ${heure}</p>
                      <p style="margin:0;color:#1C1C1C;font-size:15px;"><strong>Couverts :</strong> ${couverts} personne${parseInt(couverts) > 1 ? "s" : ""}</p>
                    </div>
                    <p style="margin:0 0 6px;color:#3B2F2F;font-size:15px;line-height:1.6;">Pour toute modification ou annulation :</p>
                    <p style="margin:0 0 28px;color:#3B2F2F;font-size:15px;">📞 <a href="tel:+33984691621" style="color:#8B2E2E;">09 84 69 16 21</a></p>
                    <p style="margin:0;color:#3B2F2F;font-size:15px;line-height:1.6;font-style:italic;">À très bientôt,<br><strong>L'équipe du Petit Breton</strong></p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 40px;background:#E9DDC8;border-top:1px solid #D6C7AC;">
                    <p style="margin:0;color:#3B2F2F;font-size:12px;font-family:Arial,sans-serif;opacity:0.7;">
                      5 Boulevard Victor · 75015 Paris · Métro Balard (ligne 8)
                    </p>
                  </td>
                </tr>
              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur envoi email réservation:", error);
    return NextResponse.json(
      { error: "Erreur serveur. Veuillez réessayer." },
      { status: 500 }
    );
  }
}

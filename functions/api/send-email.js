export async function onRequestPost(context) {
  const { request, env } = context;
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  };

  try {
    const body = await request.json();
    const { to, subject, templateType, payload } = body;

    if (!to || !subject) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing recipient or subject.' }), {
        status: 400,
        headers
      });
    }

    let htmlBody = '';
    if (templateType === 'certificate_issued') {
      htmlBody = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1px;color:#0284c7;text-transform:uppercase;">NesaDiv Salary Intelligence Credential</div>
          <h2 style="font-size:18px;color:#0f172a;margin:8px 0 12px;">Your Salary Worthiness Certificate Is Active</h2>
          <p style="font-size:13px;color:#334155;line-height:1.6;">
            Your official NesaDiv Worthiness Certificate has been recorded on our verification ledger. Share this Certificate ID during counter-offer negotiations or appraisal reviews.
          </p>
          <div style="background:#0f172a;color:#ffffff;padding:16px;border-radius:8px;margin:16px 0;font-family:monospace;">
            <div style="font-size:11px;color:#94a3b8;">CERTIFICATE ID</div>
            <div style="font-size:16px;font-weight:700;color:#38bdf8;margin-top:4px;">${payload?.certificateCode || 'NDV-2026-VERIFIED'}</div>
            <div style="font-size:12px;color:#34d399;margin-top:8px;">Calibrated Standing: ${payload?.verifiedBand || 'P50–P62'} &bull; Score: ${payload?.score || '784'}/900</div>
          </div>
          <p style="font-size:11px;color:#64748b;">Verify anytime at <a href="https://nesadiv.com/salary-dossier.html" style="color:#0284c7;">nesadiv.com/salary-dossier.html</a>. Zero-BGV Policy enforced.</p>
        </div>
      `;
    } else if (templateType === 'negotiation_synced') {
      htmlBody = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1px;color:#4f46e5;text-transform:uppercase;">NesaDiv Back-End Worthiness Officer Desk</div>
          <h2 style="font-size:18px;color:#0f172a;margin:8px 0 12px;">Negotiation Round Completed &amp; Synced to Employer Dashboard</h2>
          <p style="font-size:13px;color:#334155;line-height:1.6;">
            A NesaDiv Worthiness Officer has concluded the compensation negotiation round for <strong>${payload?.roleTitle || 'Candidate'}</strong>. All closed figures are now live on your Employer Dashboard.
          </p>
          <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:14px;border-radius:8px;margin:16px 0;font-size:13px;color:#0f172a;">
            <div><strong>Closed Fixed CTC:</strong> ₹${payload?.closedFixed || '25.5'} Lakhs</div>
            <div style="margin-top:4px;"><strong>ESOP / Retention Grant:</strong> ₹${payload?.closedEsop || '5.0'} Lakhs</div>
          </div>
          <a href="https://nesadiv.com/employer/index.html" style="display:inline-block;background:#0f172a;color:#ffffff;padding:10px 16px;border-radius:6px;font-size:12px;font-weight:600;text-decoration:none;">Open Employer Dashboard &rarr;</a>
        </div>
      `;
    } else {
      htmlBody = `<div style="font-family:Inter,Arial,sans-serif;padding:20px;color:#0f172a;">${payload?.message || 'NesaDiv Institutional Notification.'}</div>`;
    }

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'NesaDiv Desk <desk@nesadiv.com>',
        to: [to],
        subject,
        html: htmlBody
      })
    });

    const data = await resendRes.json();
    return new Response(JSON.stringify({ ok: resendRes.ok, data }), {
      status: resendRes.ok ? 200 : 502,
      headers
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'Email dispatch failed.' }), {
      status: 500,
      headers
    });
  }
}

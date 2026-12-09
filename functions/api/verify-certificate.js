export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = (url.searchParams.get('id') || '').trim().toUpperCase();

  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  };

  if (!code) {
    return new Response(JSON.stringify({ valid: false, error: 'Certificate ID is required.' }), {
      status: 400,
      headers
    });
  }

  try {
    const queryUrl = `${env.SUPABASE_URL}/rest/v1/worthiness_certificates?certificate_code=eq.${encodeURIComponent(code)}&select=certificate_code,role_summary,metro_hub,report_type,verified_band,score_snapshot,status,issued_at`;
    const res = await fetch(queryUrl, {
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`
      }
    });

    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) {
      return new Response(JSON.stringify({
        valid: false,
        error: 'No active NesaDiv Worthiness Certificate found matching ' + code
      }), { status: 404, headers });
    }

    const cert = rows[0];
    return new Response(JSON.stringify({
      valid: cert.status === 'active',
      certificate: cert
    }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({
      valid: false,
      error: 'Verification service temporarily unavailable.'
    }), { status: 500, headers });
  }
}

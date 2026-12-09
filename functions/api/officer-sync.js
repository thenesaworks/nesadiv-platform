export async function onRequestPost(context) {
  const { request, env } = context;
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  };

  try {
    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.replace('Bearer ', '').trim();
    if (!token) {
      return new Response(JSON.stringify({ ok: false, error: 'Unauthorized.' }), { status: 401, headers });
    }

    // Verify caller identity & role via Supabase
    const userRes = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${token}`
      }
    });
    if (!userRes.ok) {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid session.' }), { status: 401, headers });
    }
    const authUser = await userRes.json();

    const profRes = await fetch(`${env.SUPABASE_URL}/rest/v1/profiles?id=eq.${authUser.id}&select=id,role,email`, {
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`
      }
    });
    const profRows = await profRes.json();
    const actor = profRows[0];

    if (!actor || !['officer', 'godmode'].includes(actor.role)) {
      return new Response(JSON.stringify({ ok: false, error: 'Insufficient permissions.' }), { status: 403, headers });
    }

    const body = await request.json();
    const { actionType, handoffId, closedFixed, closedEsop, officerNotes, candidateId, newScore } = body;

    if (actionType === 'close_negotiation' && handoffId) {
      await fetch(`${env.SUPABASE_URL}/rest/v1/negotiation_handoffs?id=eq.${handoffId}`, {
        method: 'PATCH',
        headers: {
          apikey: env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: 'closed_synced',
          assigned_officer_id: actor.id,
          closed_fixed_ctc: closedFixed,
          closed_esop: closedEsop,
          officer_notes: officerNotes,
          updated_at: new Date().toISOString()
        })
      });
    } else if (actionType === 'calibrate_score' && candidateId) {
      await fetch(`${env.SUPABASE_URL}/rest/v1/candidate_worthiness?candidate_id=eq.${candidateId}`, {
        method: 'PATCH',
        headers: {
          apikey: env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          worthiness_score: newScore,
          updated_at: new Date().toISOString()
        })
      });
    } else if (actionType === 'set_role' && actor.role === 'godmode') {
      await fetch(`${env.SUPABASE_URL}/rest/v1/profiles?id=eq.${body.targetUserId}`, {
        method: 'PATCH',
        headers: {
          apikey: env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ role: body.newRole })
      });
    }

    // Write Immutable Audit Log
    await fetch(`${env.SUPABASE_URL}/rest/v1/audit_logs`, {
      method: 'POST',
      headers: {
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        actor_id: actor.id,
        actor_role: actor.role,
        action: actionType,
        target_table: actionType === 'close_negotiation' ? 'negotiation_handoffs' : 'profiles_or_worthiness',
        target_id: String(handoffId || candidateId || body.targetUserId || 'system'),
        metadata: body
      })
    });

    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'Officer sync failed.' }), { status: 500, headers });
  }
}

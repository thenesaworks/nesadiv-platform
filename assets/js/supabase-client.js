/* ==========================================================================
   NESADIV — SHARED SUPABASE AUTH, ROLE GUARD, LOGOUT & RESEND DISPATCHER
   ========================================================================== */

(function () {
  'use strict';

  const SUPABASE_URL = window.NESADIV_SUPABASE_URL || 'https://olyzmkbhbxfydenosjjn.supabase.co';
  const SUPABASE_ANON_KEY = window.NESADIV_SUPABASE_ANON_KEY || 'sb_publishable_4oHv_WTEx2_1doyXfyVEGg_oJ5ZMppd';

  function getClient() {
    if (!window.supabase || !window.supabase.createClient) {
      console.error('Supabase JS CDN not loaded.');
      return null;
    }
    if (!window._ndSupabaseClient) {
      window._ndSupabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return window._ndSupabaseClient;
  }

  async function getCurrentSessionAndProfile() {
    const sb = getClient();
    if (!sb) return { session: null, profile: null };
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return { session: null, profile: null };

    const { data: profile } = await sb
      .from('profiles')
      .select('*, companies(*)')
      .eq('id', session.user.id)
      .single();

    return { session, profile };
  }

  async function requireRole(allowedRoles, loginRedirectPath) {
    const { session, profile } = await getCurrentSessionAndProfile();
    if (!session || !profile) {
      window.location.href = loginRedirectPath;
      return null;
    }
    if (Array.isArray(allowedRoles) && !allowedRoles.includes(profile.role)) {
      if (profile.role === 'employer') window.location.href = '/employer/index.html';
      else if (profile.role === 'officer' || profile.role === 'godmode') window.location.href = '/backend/index.html';
      else window.location.href = '/candidate/index.html';
      return null;
    }
    return { session, profile };
  }

  async function signOutAndRedirect(redirectTo = '/') {
    const sb = getClient();
    if (sb) await sb.auth.signOut();
    window.location.href = redirectTo;
  }

  async function sendTransactionalEmail({ to, subject, templateType, payload }) {
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, templateType, payload })
      });
      return await res.json();
    } catch (e) {
      return { ok: false };
    }
  }

  async function verifyCertificatePublic(certCode) {
    const res = await fetch('/api/verify-certificate?id=' + encodeURIComponent(certCode));
    return await res.json();
  }

  window.NesaDivAuth = {
    getClient,
    getCurrentSessionAndProfile,
    requireRole,
    signOutAndRedirect,
    sendTransactionalEmail,
    verifyCertificatePublic
  };
})();

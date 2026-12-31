'use strict';

// This page is a handoff, not an authentication client. Only the app may
// confirm the pending address against its original authenticated guest ID.
(() => {
  const query = new URLSearchParams(window.location.search);
  const fragment = new URLSearchParams(window.location.hash.slice(1));
  const hasError = ['error', 'error_code', 'error_description'].some(
    (key) => query.has(key) || fragment.has(key)
  );

  // Supabase can return access and refresh tokens here. Do not persist,
  // forward, log, display or otherwise trust them. Remove them from the URL.
  try {
    window.history.replaceState(null, '', window.location.pathname);
  } catch {
    // The app link below is fixed and never includes callback parameters.
  }

  if (hasError) {
    document.getElementById('verification-icon').textContent = '!';
    document.getElementById('verification-icon').classList.add('error');
    document.getElementById('verification-heading').textContent = 'Verification link unavailable';
    document.getElementById('verification-description').textContent =
      'This link could not be completed. Return to SetRelay to check your email or request a new verification code.';
  }
})();

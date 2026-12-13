const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/40183c7567504bf0b16cfcd70222ad31';
const FAST_UI_TIMEOUT_MS = 1500;

/**
 * Sends form data via FormSubmit with keepalive so the email finishes
 * delivering in the background without blocking the UI for slow SMTP relays.
 */
export async function sendFormEmail(payload) {
  const fetchPromise = fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      ...payload,
      _captcha: 'false',
      _template: 'table'
    })
  }).then(async (response) => {
    const data = await response.json().catch(() => ({}));
    if (response.ok && (data.success === 'true' || data.success === true)) {
      return { ok: true };
    }
    return {
      ok: false,
      message: data.message || 'Unable to send right now. Please try again in a moment.'
    };
  });

  const timeoutPromise = new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, pendingInBackground: true }), FAST_UI_TIMEOUT_MS);
  });

  // Catch background errors silently if the UI has already resolved optimistically
  fetchPromise.catch(() => {});

  return Promise.race([fetchPromise, timeoutPromise]);
}

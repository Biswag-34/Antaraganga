type Submission = { id: string; submittedAt: string } & (
  | {
      form: 'contact';
      type: string;
      organisation: string;
      name: string;
      email: string;
      interest: string;
      message: string;
    }
  | { form: 'donation'; programme: string; programmeName: string; name: string; phone: string }
  | {
      form: 'career';
      name: string;
      email: string;
      phone: string;
      role: string;
      cvName: string;
      cvBase64: string;
    }
);

export async function sendWebsiteSubmission(submission: Submission) {
  const configuredUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  if (!configuredUrl) return false;

  try {
    const url = new URL(configuredUrl);
    const token = url.hash.slice(1);
    if (
      url.origin !== 'https://script.google.com' ||
      !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) ||
      !/^[a-f0-9]{32}$/i.test(token)
    ) {
      return false;
    }
    url.hash = '';

    const signal = AbortSignal.timeout(25000);
    let response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...submission, token }),
      redirect: 'manual',
      signal,
    });

    // ContentService returns the response through a one-time Google URL.
    const location = response.headers.get('location');
    if (response.status === 302 || response.status === 303) {
      if (!location) return false;
      const output = new URL(location);
      if (output.origin !== 'https://script.googleusercontent.com') return false;
      response = await fetch(output, { redirect: 'error', signal });
    }

    if (!response.ok) return false;
    const result = await response.json();
    return result?.ok === true && result.id === submission.id && result.form === submission.form;
  } catch {
    return false;
  }
}

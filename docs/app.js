const localPreview = location.origin === "http://127.0.0.1:8765";
const api = localPreview ? "http://127.0.0.1:8787" : "https://disaster-risk-2027-registration.cellis212.workers.dev";
const form = document.querySelector("#registration-form");
const fields = document.querySelector("#registration-fields");
const submit = form.querySelector("button[type='submit']");
const formStatus = document.querySelector("#registration-status");

function message(text, kind = "") {
  formStatus.textContent = text;
  formStatus.dataset.kind = kind;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  submit.disabled = true;
  message("Submitting your registration…");

  try {
    const response = await fetch(`${api}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "omit",
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (!response.ok) {
      message(result.error || "Registration is unavailable. Please try again.", "error");
      if (response.status === 403) form.elements.code.focus();
      return;
    }

    form.reset();
    message("You’re registered. We’ll see you in Iowa City!", "success");
  } catch {
    message("We couldn’t confirm your registration. Please try again or contact the organizer.", "error");
  } finally {
    submit.disabled = false;
  }
});

fields.disabled = false;

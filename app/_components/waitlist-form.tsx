"use client";

import { type FormEvent, useState } from "react";

type State = "idle" | "submitting" | "success" | "error";

interface Props {
  source?: string; // logged on the row so we know which page captured the signup
}

export function WaitlistForm({ source = "homepage" }: Props) {
  const [state, setState] = useState<State>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");
    setState("submitting");

    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const hp = String(fd.get("hp") ?? "");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, hp }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setState("error");
        setErrorMessage(
          typeof data?.message === "string" && data.message
            ? data.message
            : "Something went wrong. Try again?",
        );
        return;
      }

      setState("success");
    } catch {
      setState("error");
      setErrorMessage("Network error. Check your connection and retry.");
    }
  }

  if (state === "success") {
    return (
      <div
        className="mt-5 max-w-[440px] rounded-md border border-hairline bg-card px-4 py-3"
        role="status"
        aria-live="polite"
      >
        <p className="text-[15px] text-ink">
          Thanks, you&rsquo;re on the list.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-5 max-w-[440px] flex flex-col sm:flex-row gap-2"
      aria-label="Waitlist signup"
      noValidate
    >
      <label htmlFor="email" className="sr-only">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@inbox.in"
        className="input-line"
        autoComplete="email"
        disabled={state === "submitting"}
      />

      {/* Honeypot — hidden from users, attractive to dumb bots. The Go
          service silently no-ops if this is non-empty. */}
      <input
        type="text"
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[10000px] top-0 w-px h-px"
      />

      <button
        type="submit"
        className="btn btn-primary shrink-0"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? (
          "Sending…"
        ) : (
"Notify me"
        )}
      </button>

      {state === "error" && (
        <p
          className="sm:basis-full mt-2 text-[13px] text-saffron text-left"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage}
        </p>
      )}
    </form>
  );
}

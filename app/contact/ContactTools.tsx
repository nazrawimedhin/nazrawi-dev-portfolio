"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiCheck, FiCopy, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { makeDraft } from "./draft";
import { profile } from "../_portfolio/profile";

const localClock = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timezone, hour: "numeric", minute: "2-digit", timeZoneName: "short",
});

export function SeattleTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(localClock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className="flex items-center gap-2 text-sm text-slate-400">
      <FiMapPin aria-hidden="true" size={16} className="text-[#67dc8b]" />
      {profile.location}
      <span aria-hidden="true" className="mx-1">·</span>
      <span className="tabular-nums">{time || "Pacific time"}</span>
    </p>
  );
}

function CopyButton({ value, label, iconOnly = false }: { value: string; label: string; iconOnly?: boolean }) {
  const [status, setStatus] = useState<"copied"|"manual"|null>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);

  async function copy() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      reset.current = setTimeout(() => setStatus(null), 2400);
    } catch {
      // Clipboard access can be unavailable in embedded browsers.
      setStatus("manual");
    }
  }
  return (
    <span className="relative inline-flex items-center">
      <button aria-label={label} type="button" title={label} onClick={copy}
        className={"inline-flex min-h-11 items-center justify-center gap-2 rounded text-sm text-slate-300 hover:text-[#67dc8b] " + (iconOnly ? "w-10" : "")}>
        {status === "copied" ? <FiCheck size={18} className="text-[#67dc8b]"/> : <FiCopy size={17}/>}
        {!iconOnly && (status === "copied" ? "Copied" : label)}
      </button>
      <span role="status" className="absolute right-0 bottom-full z-10 whitespace-nowrap rounded bg-slate-700 px-2 py-1 text-sm text-white empty:hidden">
        {status === "copied" && iconOnly ? "Email copied" : ""}
      </span>
      {status === "manual" && (
        <span className="absolute right-0 bottom-full z-10 grid w-[min(17rem,74vw)] gap-2 rounded-md border border-slate-600 bg-slate-800 p-3 text-sm text-white">
          Select and copy manually
          <textarea readOnly rows={iconOnly ? 1 : 5} aria-label="Text to copy" onFocus={e => e.target.select()} value={value} className="w-full rounded bg-slate-900 p-2"/>
          <button type="button" className="justify-self-end text-[#67dc8b]" onClick={() => setStatus(null)}>Close</button>
        </span>
      )}
    </span>
  );
}

export function EmailAddress() {
  return (
    <div className="flex min-w-0 items-center gap-1">
      <a href={"mailto:" + profile.email} className="inline-flex min-h-11 min-w-0 items-center gap-2.5 text-[1rem] text-[#67dc8b] hover:underline hover:underline-offset-4 sm:text-md">
        <FiMail className="hidden shrink-0 min-[350px]:block" size={20} aria-hidden="true" />
        <span className="wrap-anywhere">{profile.email}</span>
      </a>
      <CopyButton value={profile.email} label="Copy email address" iconOnly />
    </div>
  );
}

const control = "w-full rounded-lg border border-[#384359] bg-[#171f33] px-4 py-2 text-base leading-6 text-slate-50 placeholder:text-[#8e9bb1] transition-colors hover:border-slate-500 focus:border-[#67dc8b] focus:ring-2 focus:ring-[#67dc8b]/15 focus:outline-none";
const field = "grid min-w-0 gap-2 text-[.95rem] font-medium text-slate-100";

export function ContactForm() {
  const [draft, setDraft] = useState("");
  const [opened, setOpened] = useState(false);
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) || "").trim();
    for (const key of ["name", "email", "subject", "message"]) {
      if (read(key)) continue;
      const input = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      input.setCustomValidity("Please fill out this field.");
      input.reportValidity();
      return;
    }
    const prepared = makeDraft(profile.email, data);
    setDraft(prepared.text);
    setOpened(true);
    window.location.href = prepared.uri;
  }

  return (
    <form className="grid min-w-0 gap-5 sm:gap-6" aria-label="Contact Nazrawi" onSubmit={openDraft}
      onInput={event => {
        (event.target as HTMLInputElement | HTMLTextAreaElement).setCustomValidity("");
        setDraft(makeDraft(profile.email, new FormData(event.currentTarget)).text);
        setOpened(false);
      }}>
      <div className="grid gap-5 sm:grid-cols-2 lg:gap-4 md:mt-6">
        <label className={field}>Your name
          <input required type="text" name="name" autoComplete="name" maxLength={80} placeholder="Full name" className={control}/>
        </label>
        <label className={field}>Email address
          <input required type="email" name="email" autoComplete="email" maxLength={160} placeholder="you@company.com" className={control}/>
        </label>
      </div>
      <label className={field}>Subject
        <input required type="text" name="subject" maxLength={120} placeholder="What’s this about?" className={control}/>
      </label>
      <label className={field}>Message
        <textarea required name="message" rows={5} maxLength={1200} placeholder="Tell me about the role, your team, or your idea…" className={control + " min-h-36 resize-y"}/>
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:justify-center">
        <button type="submit" className="inline-flex min-h-8 items-center justify-center gap-2.5 rounded-md bg-slate-100 px-4 py-1 font-medium text-[#111729] transition-colors hover:bg-[#79e59b] max-sm:w-full">
          <FiSend size={15} aria-hidden="true" /> Open email draft
        </button>
        {draft ? <CopyButton label="Copy message" value={draft} /> : <button className="text-sm text-slate-400 button">Send from your email app.</button>}
      </div>
      <p role="status" className="text-sm leading-relaxed text-slate-300 empty:hidden">
        {opened && "Send the draft in your email app. If it didn’t open, copy your message and email me directly."}
      </p>
    </form>
  );
}

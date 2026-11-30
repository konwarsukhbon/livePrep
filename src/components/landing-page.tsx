"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";
import {
  Bold,
  FileText,
  FolderOpen,
  Italic,
  List,
  MessageSquare,
  Underline,
  Users,
} from "lucide-react";

const APP_NAME = "livePrep";

const features = [
  {
    icon: Users,
    title: "Write together",
    text: "Edit the same document with your team in real time.",
  },
  {
    icon: FolderOpen,
    title: "Stay organised",
    text: "Keep your documents in one place and find them quickly.",
  },
  {
    icon: MessageSquare,
    title: "Work as a team",
    text: "Collaborate on documents inside your organisation.",
  },
];

// Dotted background texture. Change the colour or spacing here.
const dottedBackground = {
  backgroundImage: "radial-gradient(#cbd5e1 1.2px, transparent 1.2px)",
  backgroundSize: "18px 18px",
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

const floatingCard =
  "absolute hidden rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-xl shadow-slate-900/10 xl:block";

function Avatar({ letter, color }: { letter: string; color: string }) {
  return (
    <span className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-medium text-white ${color}`}>
      {letter}
    </span>
  );
}

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <header className="flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <FileText className="h-5 w-5" />
          </span>
          <span className="text-xl font-semibold tracking-tight">{APP_NAME}</span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4">
          <a href="#features" className={`hidden rounded-md px-3 py-2 text-sm text-slate-600 hover:text-slate-900 sm:block ${focusRing}`}>
            Features
          </a>
          <SignInButton mode="modal">
            <button className={`rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 ${focusRing}`}>
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className={`rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium transition hover:bg-slate-50 ${focusRing}`}>
              Sign up
            </button>
          </SignUpButton>
        </nav>
      </header>

      <main className="flex flex-1 flex-col px-3 pb-3">
        <section
          className="relative flex min-h-[640px] flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 px-6 py-20 text-center"
          style={dottedBackground}
        >
          {/* Floating decorations (large screens only) */}
          <div aria-hidden="true">
            <div className={`${floatingCard} left-10 top-12 w-56 -rotate-6`}>
              <div className="flex items-center gap-2">
                <Avatar letter="A" color="bg-violet-500" />
                <span className="text-sm font-medium">Comment</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">Can we make this intro shorter?</p>
            </div>

            <div className={`${floatingCard} right-10 top-14 rotate-6`}>
              <div className="flex gap-2">
                {[Bold, Italic, Underline, List].map((Icon, index) => (
                  <span key={index} className={`flex h-9 w-9 items-center justify-center rounded-lg ${index === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>

            <div className={`${floatingCard} bottom-10 left-12 w-60 rotate-3`}>
              <p className="text-sm font-semibold">Recent documents</p>
              {["Project plan", "Meeting notes", "Study guide"].map((name) => (
                <div key={name} className="mt-2 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm">
                  <FileText className="h-4 w-4 text-blue-600" />
                  {name}
                </div>
              ))}
            </div>

            <div className={`${floatingCard} bottom-14 right-12 w-56 -rotate-3`}>
              <p className="text-sm font-semibold">Editing now</p>
              <div className="mt-3 flex -space-x-2">
                <Avatar letter="A" color="bg-violet-500" />
                <Avatar letter="B" color="bg-emerald-500" />
                <Avatar letter="C" color="bg-amber-500" />
              </div>
              <div className="mt-4 h-2 w-full rounded bg-slate-200" />
              <div className="mt-2 flex items-center gap-1">
                <div className="h-2 w-2/3 rounded bg-emerald-200" />
                <div className="h-4 w-0.5 animate-pulse bg-emerald-600" />
              </div>
            </div>
          </div>

          <span className="mb-8 flex h-20 w-20 rotate-3 items-center justify-center rounded-3xl bg-white shadow-xl shadow-slate-900/10">
            <FileText className="h-10 w-10 text-blue-600" />
          </span>

          <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl sm:leading-tight">
            Draft, edit, and share
            <span className="block text-slate-400">in real time</span>
          </h1>

          <p className="mt-6 max-w-md text-lg text-slate-600">
            Create documents and work on them with your team, all from your browser.
          </p>

          <SignUpButton mode="modal">
            <button className={`mt-8 rounded-xl bg-blue-600 px-8 py-4 font-medium text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 ${focusRing}`}>
              Start writing
            </button>
          </SignUpButton>
        </section>

        <section id="features" className="mx-auto grid w-full max-w-5xl gap-4 py-16 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <Icon className="h-6 w-6 text-blue-600" />
              <h2 className="mt-4 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
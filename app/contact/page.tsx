"use client";

import { useState } from "react";
import { Badge, Button, Input } from "@/components/ui";
import { Mail, MessageSquare, Phone } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <Badge className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">Contact</Badge>
      <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Talk to the team behind the brand.</h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-white/65">
        This contact page is intentionally simple and premium, keeping the emphasis on trust, clarity, and conversion.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          {[
            { icon: Mail, title: "Email", text: "support@apexhydrate.com" },
            { icon: Phone, title: "Phone", text: "+1 (555) 014-2026" },
            { icon: MessageSquare, title: "Live chat", text: "Mon-Fri, 9am to 6pm" },
          ].map((item) => (
            <div key={item.title} className="glass-panel flex items-center gap-4 rounded-[1.5rem] p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-sm text-white/55">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="glass-panel rounded-[2rem] p-6" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
            <Input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us what you need"
            className="mt-4 min-h-44 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-cyan-400/60"
          />
          <div className="mt-4 flex justify-end">
            <Button variant="primary" className="h-12 px-6">
              Send message
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

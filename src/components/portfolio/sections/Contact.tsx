import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useProfile";
import { useLocale } from "@/lib/i18n";
import { submitContact } from "@/services/contact";
import { SectionHeading } from "../SectionHeading";
export function Contact({ number }: { number: string }) {
  const { personalInfo, profileCopy } = useProfile(); const { lang, t } = useLocale(); const [sending, setSending] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setSending(true); const el = e.currentTarget; const f = new FormData(el);
    try { await submitContact({ name: String(f.get("name") ?? ""), email: String(f.get("email") ?? ""), subject: String(f.get("subject") ?? ""), message: String(f.get("message") ?? "") }); toast.success(t.form.success); el.reset(); } catch { toast.error(t.form.error); } finally { setSending(false); } }
  return <section id="contact" className="section-shell"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading number={number} title={t.contactTitle} />
    <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-lg leading-8 text-muted-foreground">{t.contactIntro}</p><div className="mt-8 space-y-4"><a className="contact-row" href={`mailto:${personalInfo.email}`}><Mail />{personalInfo.email}</a><a className="contact-row" href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}><Phone /><span dir="ltr">{personalInfo.phone}</span></a><div className="contact-row"><MapPin />{profileCopy[lang].location}</div></div></div>
      <form onSubmit={onSubmit} className="flex flex-col gap-5 border border-border p-6"><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">{t.form.name}<input className="field-input" name="name" required autoComplete="name" /></label><label className="field-label">{t.form.email}<input className="field-input" name="email" type="email" required autoComplete="email" /></label></div><label className="field-label">{t.form.subject}<input className="field-input" name="subject" required /></label><label className="field-label">{t.form.message}<textarea className="field-input min-h-36" name="message" required /></label><Button variant="hero" size="lg" disabled={sending}>{sending ? t.form.sending : t.form.submit}{!sending && <Send className="rtl:-scale-x-100" />}</Button></form></div>
  </div></section>;
}

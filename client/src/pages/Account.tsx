import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, MessageCircle, UserRound } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { whatsappUrl } from "@/lib/access";

type Saved = { name?: string; email?: string; country?: string; stage?: string; goal?: string; phone?: string; createdAt?: string };

export default function Account() {
  const [language, setLanguage] = useState<"ar" | "en">(() => {
    try { return localStorage.getItem("startup-academy-language") === "en" ? "en" : "ar"; } catch { return "ar"; }
  });
  const isArabic = language === "ar";
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("startup-academy-registration");
      if (raw) setSaved(JSON.parse(raw) as Saved);
    } catch {}
    const onLang = () => {
      try { setLanguage(localStorage.getItem("startup-academy-language") === "en" ? "en" : "ar"); } catch {}
    };
    window.addEventListener("storage", onLang);
    return () => window.removeEventListener("storage", onLang);
  }, []);

  usePageMeta({
    language,
    titleAr: "حسابك — Startup Academy",
    titleEn: "Your account — Startup Academy",
    descriptionAr: "بيانات تسجيلك في Startup Academy وروابط الوصول السريع.",
    descriptionEn: "Your Startup Academy registration details and quick links.",
    path: "/account",
    type: "WebPage",
  });

  const rows: { label: string; value: string }[] = [];
  if (saved) {
    const push = (label: string, value?: string) => { if (value) rows.push({ label, value }); };
    push(isArabic ? "الاسم" : "Name", saved.name);
    push(isArabic ? "البريد الإلكتروني" : "Email", saved.email);
    push(isArabic ? "الهاتف" : "Phone", saved.phone);
    push(isArabic ? "مرحلة المشروع" : "Project stage", saved.stage);
    push(isArabic ? "الهدف الحالي" : "Current goal", saved.goal);
  }

  return (
    <div className="standalone-page" dir={isArabic ? "rtl" : "ltr"}>
      <header className="standalone-header">
        <a className="brand" href="/">
          <span className="brand-mark"><UserRound size={16} /></span>
          <span><strong>Startup Academy</strong><small>2026—2027</small></span>
        </a>
        <div className="header-actions">
          <a className="back-link" href="/"><ArrowLeft size={16} /> {isArabic ? "العودة للموقع" : "Back to website"}</a>
        </div>
      </header>
      <main className="registration-layout">
        <section className="registration-intro">
          <span className="eyebrow"><UserRound size={15} /> {isArabic ? "حسابك" : "Your account"}</span>
          <h1>{isArabic ? <>بياناتك <em>في مكان واحد.</em></> : <>Your details, <em>in one place.</em></>}</h1>
          <p>
            {isArabic
              ? "هنا اللي سجّلته في الأكاديمية على هذا الجهاز، وروابط سريعة للدليل والباقات."
              : "Here is what you registered on this device, with quick links to the directory and the plans."}
          </p>
        </section>
        <section className="registration-card">
          {saved ? (
            <div className="success-state">
              <CheckCircle2 size={44} />
              <h2>{isArabic ? "تسجيلك محفوظ" : "Your registration is saved"}</h2>
              <ul className="account-list">
                {rows.map((row) => (
                  <li key={row.label}><span>{row.label}</span><strong>{row.value}</strong></li>
                ))}
              </ul>
              <div className="contact-actions">
                <a className="button button-primary" href="/programs">{isArabic ? "افتح دليل البرامج" : "Open the program directory"} <ArrowLeft size={17} /></a>
                <a className="button button-secondary" href="/dashboard">{isArabic ? "الباقات والعضوية" : "Plans and membership"} <ArrowLeft size={17} /></a>
              </div>
              <a className="button button-secondary" href={whatsappUrl(isArabic ? "مرحبًا، سجّلت في Startup Academy وأريد تفعيل الوصول." : "Hello, I registered on Startup Academy and would like my access activated.")} target="_blank" rel="noreferrer">
                <MessageCircle size={17} /> {isArabic ? "كلّم الفريق على واتساب" : "Message the team on WhatsApp"}
              </a>
              <small className="privacy-note">
                {isArabic
                  ? "البيانات دي محفوظة على جهازك فقط. لو سجّلت على جهاز تاني، هتلاقي حسابك فاضي هنا."
                  : "These details are stored on this device only. If you registered on another device, this page will look empty."}
              </small>
            </div>
          ) : (
            <div className="success-state">
              <UserRound size={44} />
              <h2>{isArabic ? "لسه مفيش تسجيل على الجهاز ده" : "No registration on this device yet"}</h2>
              <p>
                {isArabic
                  ? "سجّل بياناتك مرة واحدة، وبعدها هتلاقيها هنا وتقدر تفتح دليل البرامج."
                  : "Register once, then your details live here and the program directory opens."}
              </p>
              <div className="contact-actions">
                <a className="button button-primary" href="/register">{isArabic ? "سجّل الآن" : "Register now"} <ArrowLeft size={17} /></a>
                <a className="button button-secondary" href="/programs">{isArabic ? "دليل البرامج" : "Program directory"} <ArrowLeft size={17} /></a>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

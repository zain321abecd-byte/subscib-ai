import Link from "next/link";
import { panelSignInHref } from "@/lib/panel/sign-in-path";
import VerifyClient from "./VerifyClient";
import { getContactLinks } from "@/lib/contact-links";

export const metadata = {
  title: "Verify your email — SubscribAI",
  description: "Verify your SubscribAI account with the code or link from your email.",
  robots: { index: false, follow: false },
};

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const [params, { whatsappUrl }] = await Promise.all([searchParams, getContactLinks()]);
  const token = (params.token || "").trim();
  const email = (params.email || "").trim();
  const next = params.next || (params.source === "panel" ? "/panel/dashboard" : "/account");
  const error = params.error_description || params.error;
  const panelLogin = panelSignInHref(next, email);

  // Surface an upstream error (rare; only when the email link arrives malformed).
  if (error) {
    return (
      <section className="auth-section">
        <div className="auth-card">
          <div className="confirm-hero confirm-hero-error">
            <i className="fa-solid fa-circle-xmark"></i>
          </div>
          <h1>Couldn&rsquo;t verify your email</h1>
          <p className="auth-tagline">{decodeURIComponent(error as string)}</p>
          <Link href={panelLogin ?? "/login"} className="btn btn-primary btn-large auth-submit">
            Try signing in <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </section>
    );
  }

  return <VerifyClient token={token} email={email} next={next} whatsappUrl={whatsappUrl} />;
}

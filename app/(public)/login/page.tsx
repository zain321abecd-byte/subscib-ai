import { Suspense } from "react";
import { redirect } from "next/navigation";
import { panelSignInHref } from "@/lib/panel/sign-in-path";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Sign in",
  description: "Sign in or create your SubscribAI account.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ next?: string; email?: string }>;
}) {
  const { next, email } = await searchParams;
  const panelLogin = panelSignInHref(next, email);
  if (panelLogin) redirect(panelLogin);

  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

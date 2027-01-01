import type { Metadata } from "next";
import { registerPath, safeNext } from "@/lib/redirect";
import { AuthHeading, AuthSwitch } from "../_components/AuthParts";
import AuthTabs from "../_components/AuthTabs";
import LoginForm from "./_components/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = safeNext((await searchParams).next);
  return (
    <>
      <AuthTabs current="login" next={next} />
      <AuthHeading title="Welcome back." text="Come back to the crafts and makers you love." />
      <LoginForm next={next} />
      <AuthSwitch question="New to Roots & Crafts?" href={registerPath(next)} label="Sign up" />
    </>
  );
}

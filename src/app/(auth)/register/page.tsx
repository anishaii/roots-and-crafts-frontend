import type { Metadata } from "next";
import { loginPath, safeNext } from "@/lib/redirect";
import { AuthHeading, AuthSwitch } from "../_components/AuthParts";
import AuthTabs from "../_components/AuthTabs";
import RegisterForm from "./_components/RegisterForm";

export const metadata: Metadata = { title: "Sign up" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = safeNext((await searchParams).next);
  return (
    <>
      <AuthTabs current="register" next={next} />
      <AuthHeading title="Create an account" text="Find meaningful craft or share what you make." />
      <RegisterForm next={next} />
      <AuthSwitch question="Already have an account?" href={loginPath(next)} label="Log in" />
    </>
  );
}

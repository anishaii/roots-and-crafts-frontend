"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { handleJoinJournal } from "@/lib/actions/subscriber-action";
import { emailField } from "@/lib/fields";

const journalSchema = z.object({ email: emailField });
type JournalData = z.infer<typeof journalSchema>;

export default function JournalForm() {
  const [joined, setJoined] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JournalData>({ resolver: zodResolver(journalSchema), defaultValues: { email: "" } });

  const onSubmit = async ({ email }: JournalData) => {
    try {
      const result = await handleJoinJournal(email);
      if (result.success) setJoined(true);
      else toast.error(result.message);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (joined) {
    return (
      <p role="status" className="mt-8 rounded-lg bg-background px-6 py-5 text-center font-semibold">
        Thank you, you joined the journal.
      </p>
    );
  }

  const error = errors.email?.message;
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8">
      <Label htmlFor="journal-email">Email address</Label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Input
          id="journal-email"
          type="email"
          variant="box"
          autoComplete="email"
          placeholder="name@example.com"
          aria-invalid={!!error}
          aria-describedby={error ? "journal-email-error" : undefined}
          {...register("email")}
        />
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Joining…" : "Join the journal"} <ArrowRight />
        </Button>
      </div>
      {error && (
        <p id="journal-email-error" role="alert" className="mt-2 text-sm font-medium text-[#7f2f37]">
          {error}
        </p>
      )}
      <p className="mt-3 text-center text-sm text-balance">
        One maker&apos;s story in each letter. Unsubscribe any time.
      </p>
    </form>
  );
}

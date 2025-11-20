"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ContactFormValues, contactSchema } from "@/lib/validation/contact";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      setStatus("idle");
      setLoading(true);

      await axios.post(
        `${process.env.NEXT_PUBLIC_CMS_URL}/api/contactSubmissions`,
        values,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setLoading(false);
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 border rounded-lg p-6 shadow-sm"
    >
      {/* NAME */}
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <Input {...form.register("name")} placeholder="John Doe" />
        {form.formState.errors.name && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <Input {...form.register("email")} placeholder="you@example.com" />
        {form.formState.errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      {/* MESSAGE */}
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <Textarea
          {...form.register("message")}
          placeholder="How can we help you?"
          rows={5}
        />
        {form.formState.errors.message && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.message.message}
          </p>
        )}
      </div>

      {/* BUTTON */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </Button>

      {/* STATUS */}
      {status === "success" && (
        <p className="text-green-600 text-sm">Message sent successfully!</p>
      )}

      {status === "error" && (
        <p className="text-red-600 text-sm">Something went wrong. Try again.</p>
      )}
    </form>
  );
}

import ContactForm from "@/components/forms/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-semibold mb-4">Contact Us</h1>
      <p className="text-neutral-600 mb-10">
        Have a question or want to talk to our team? Fill out the form below.
      </p>

      <ContactForm />
    </div>
  );
}

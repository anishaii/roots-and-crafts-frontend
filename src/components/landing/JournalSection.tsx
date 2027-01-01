import JournalForm from "@/components/landing/JournalForm";

// "Letters from the workshop"
export default function JournalSection() {
  return (
    <section aria-labelledby="journal-title" className="bg-sand py-16 lg:py-20">
      <div className="page-width">
        <div className="text-center">
          <p className="section-label">Letters from the workshop</p>
          <h2 id="journal-title" className="section-title mt-3">
            Meet the hands behind <em className="block">the things you love.</em>
          </h2>
        </div>
        <div className="mx-auto max-w-[520px]">
          <JournalForm />
        </div>
      </div>
    </section>
  );
}

import SectionHeading from "../ui/SectionHeading";
import UseCaseCard from "../ui/UseCaseCard";
import { useCases } from "../../data/useCases";

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="py-24 px-6 bg-[var(--color-bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          overline="Use Cases"
          title="Infinite Possibilities"
          subtitle="From conversational AI to predictive analytics — discover how Schrödinger AI transforms industries."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {useCases.map((useCase, i) => (
            <UseCaseCard key={i} {...useCase} />
          ))}
        </div>
      </div>
    </section>
  );
}

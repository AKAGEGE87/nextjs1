import Illustration from "./Illustration";
import FAQItem from "./FAQItem";

const data = [
  { question: "How many team members can I invite?", answer: "" },
  {
    question: "What is the maximum file upload size?",
    answer:
      "No more than 2GB. All files in your account must fit your allotted storage space."
  },
  { question: "How do I reset my password?", answer: "" },
  { question: "Can I cancel my subscription?", answer: "" },
  { question: "Do you provide additional support?", answer: "" }
];

export default function FAQ() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#b36cff] to-[#6b6bff] px-4">
      <div className="bg-white rounded-[28px] shadow-2xl max-w-[1100px] w-full p-10 md:p-12 flex flex-col md:flex-row gap-10">
        <Illustration />

        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-8 text-center md:text-left">
            FAQ
          </h2>

          <div className="space-y-4">
            {data.map((item, i) => (
              <FAQItem key={i} {...item} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

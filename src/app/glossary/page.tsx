import { glossary } from "@/data/glossary";
import { PageHeader } from "@/components/ui";
import { GlossaryList } from "./GlossaryList";

export const metadata = { title: "Glosarium · UX Mastery Lab", description: "Istilah UI/UX dalam bahasa sehari-hari, lengkap dengan contohnya." };

export default function GlossaryPage() {
  return (
    <div className="wrap pb-24 pt-6">
      <PageHeader title={`${glossary.length} istilah, tanpa bahasa rumit.`} desc="Kata-kata yang akan terus kamu dengar di rapat, lowongan, dan artikel desain." />
      <GlossaryList terms={[...glossary].sort((a, b) => a.term.localeCompare(b.term))} />
    </div>
  );
}

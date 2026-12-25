import { PageHeader } from "@/components/ui";
import { Playground } from "./Playground";

export const metadata = { title: "Playground · UX Mastery Lab", description: "Sembilan alat kecil untuk melatih rasa desain langsung di browser." };

export default function PlaygroundPage() {
  return (
    <div className="wrap pb-24 pt-6">
      <PageHeader title="Geser, lihat, rasakan bedanya." desc="Sembilan alat kecil untuk melatih rasa desain. Perubahan langsung terlihat, dan banyak yang hasilnya bisa disalin sebagai CSS." />
      <Playground />
    </div>
  );
}

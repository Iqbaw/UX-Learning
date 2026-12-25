import { curriculum } from "@/data/curriculum";
import { Poster } from "@/components/Poster";
import { Dashboard } from "./Dashboard";

export const metadata = { title: "Belajar · UX Mastery Lab" };

export default function DashboardPage() {
  const posters = Object.fromEntries(curriculum.map((m) => [m.id, <Poster key={m.id} id={m.id} className="live" />]));
  return <Dashboard posters={posters} />;
}

import { caseStudies, portfolioChecklist } from "@/data/portfolio";
import { Checklist } from "@/components/Checklist";
import { PageHeader } from "@/components/ui";
import { CaseTabs } from "./CaseTabs";

export const metadata = { title: "Panduan portfolio · UX Mastery Lab", description: "Tiga kerangka studi kasus lengkap dengan contoh kalimatnya." };

export default function PortfolioPage() {
  return (
    <div className="pb-24">
      <div className="wrap pt-6">
        <PageHeader title="Portfolio yang menunjukkan cara berpikirmu." desc="Tiga kerangka studi kasus dengan panduan dan contoh kalimat di tiap bagian. Contohnya rekaan: ganti dengan ceritamu sendiri, dan jangan mengarang angka." />
      </div>
      <div data-r="wipe" className="wrap">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[21/9]">
          <img src="/photos/tablet-1120.webp" srcSet="/photos/tablet-560.webp 560w, /photos/tablet-1120.webp 1120w" sizes="(min-width: 1240px) 1176px, 92vw" width={1120} height={747} alt="Rangka layar aplikasi digambar di tablet" className="drift h-[118%] w-full object-cover" style={{ "--drift": "24px" } as React.CSSProperties} />
        </div>
      </div>
      <div className="wrap mt-16 grid gap-14 lg:grid-cols-[1fr_340px]">
        <CaseTabs studies={caseStudies} />
        <aside className="card self-start p-5 sm:p-7 lg:sticky lg:top-24">
          <h2 className="mb-4 text-xl font-bold">Sebelum dikirim</h2>
          <Checklist storageKey="portfolio-global" items={portfolioChecklist} />
        </aside>
      </div>
    </div>
  );
}

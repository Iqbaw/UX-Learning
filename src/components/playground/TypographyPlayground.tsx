"use client";

import { usePersistentState } from "@/lib/usePersistentState";
import { CopyButton } from "./CopyButton";
import { Slider, Split, Stage } from "./parts";
import { InfoCallout } from "@/components/ui";

export default function TypographyPlayground() {
  const [h1, setH1] = usePersistentState<number>("type-h1", 34);
  const [body, setBody] = usePersistentState<number>("type-body", 16);
  const [weight, setWeight] = usePersistentState<number>("type-weight", 700);
  const [lh, setLh] = usePersistentState<number>("type-lh", 1.5);

  const [tone, title, msg] =
    body > 20
      ? (["amber", "Isi terlalu besar", "Di atas 20px, paragraf terasa seperti judul. Coba 15 sampai 18px."] as const)
      : h1 / body < 1.4
        ? (["amber", "Judul belum menonjol", "Selisihnya terlalu kecil. Besarkan judul atau kecilkan isi."] as const)
        : lh < 1.35
          ? (["amber", "Baris terlalu rapat", "Mata gampang salah baris. Naikkan ke sekitar 1,5."] as const)
          : (["green", "Hierarkinya jelas", "Judul terbaca dulu, lalu mata turun ke isi."] as const);

  return (
    <Split
      controls={
        <>
          <Slider label="Ukuran judul" value={h1} min={18} max={56} unit="px" onChange={setH1} />
          <Slider label="Ukuran isi" value={body} min={10} max={28} unit="px" onChange={setBody} />
          <Slider label="Ketebalan judul" value={Math.min(700, Math.max(400, weight))} min={400} max={700} step={100} onChange={setWeight} />
          <Slider label="Jarak baris isi" value={lh} min={1} max={2} step={0.05} onChange={setLh} />
          <InfoCallout tone={tone} title={title}>{msg}</InfoCallout>
          <CopyButton value={`.judul {\n  font-size: ${h1}px;\n  font-weight: ${weight};\n  line-height: 1.1;\n}\n.isi {\n  font-size: ${body}px;\n  line-height: ${lh};\n}`} className="justify-self-start" />
        </>
      }
    >
      <Stage>
        <div className="card w-full max-w-lg p-6 sm:p-9">
          <p className="font-bold tracking-tight" style={{ fontSize: h1, fontWeight: weight, lineHeight: 1.1 }}>Kedai kecil dengan antrean panjang</p>
          <p className="mt-4" style={{ fontSize: body, lineHeight: lh }}>
            Setiap pagi, dua puluh orang berdiri di depan pintu biru itu. Bukan karena kopinya paling enak, tapi karena pemiliknya ingat semua nama.
          </p>
          <p className="mt-4 text-muted" style={{ fontSize: Math.max(12, body - 3) }}>Bandung, 4 menit baca</p>
        </div>
      </Stage>
    </Split>
  );
}

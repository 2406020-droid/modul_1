"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  ArrowRight,
  Camera,
  Code2,
  LayoutTemplate,
  Mail,
  MapPin,
  Phone,
  Star,
  Wrench,
} from "lucide-react";
import { PressureTypeHero } from "@/components/ui/pressure-type-hero";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const scrollTo = (id: string) => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
};

const NAV_LINKS = [
  { id: "layanan", label: "Layanan" },
  { id: "portofolio", label: "Portofolio" },
  { id: "proses", label: "Proses" },
  { id: "paket", label: "Paket" },
  { id: "kontak", label: "Kontak" },
];

const LAYANAN = [
  {
    icon: LayoutTemplate,
    title: "Landing Page UMKM",
    desc: "Halaman promosi yang langsung menjelaskan produk, harga, dan alasan pelanggan harus memilih bisnis Anda.",
    points: ["Desain UI/UX", "HTML & CSS", "Mobile-first"],
  },
  {
    icon: Code2,
    title: "Frontend Website",
    desc: "Website katalog, profil bisnis, atau portofolio dengan halaman yang cepat, interaktif, dan mudah dirawat.",
    points: ["HTML / CSS / JS", "React / Next.js", "Animasi halus"],
  },
  {
    icon: Wrench,
    title: "Redesign & Maintenance",
    desc: "Website lama terasa kaku? Kami rapikan tampilan, perbaiki bug, dan bantu update konten secara berkala.",
    points: ["Audit UI", "Perbaikan bug", "Update konten"],
  },
];

const PORTFOLIO = [
  {
    title: "Kopi Senja",
    tag: "Landing Page",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80&auto=format&fit=crop",
    desc: "Landing page kedai kopi lokal dengan menu interaktif dan galeri suasana.",
  },
  {
    title: "Batik Loka",
    tag: "Katalog Produk",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80&auto=format&fit=crop",
    desc: "Katalog batik modern dengan filter kategori dan halaman detail produk.",
  },
  {
    title: "Warung Jenggo",
    tag: "Redesign",
    img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&q=80&auto=format&fit=crop",
    desc: "Redesign warung kuliner dengan menu online dan tombol pesan WhatsApp.",
  },
];

const PAKET = [
  {
    name: "Paket Hemat",
    price: "Rp 2.500.000",
    target: "Untuk UMKM yang baru mulai",
    features: [
      "Landing page 5 halaman",
      "Responsive di HP & laptop",
      "SEO dasar",
      "Tombol WhatsApp",
    ],
    cta: "Mulai Sekarang",
    popular: false,
  },
  {
    name: "Paket Standar",
    price: "Rp 5.000.000",
    target: "Untuk bisnis yang siap tumbuh",
    features: [
      "Landing page 10 halaman",
      "Blog / artikel",
      "Galeri produk",
      "Form kontak",
      "SEO lanjutan",
    ],
    cta: "Pesan Paket",
    popular: true,
  },
  {
    name: "Paket Josjis",
    price: "Rp 8.000.000+",
    target: "Untuk kebutuhan custom",
    features: [
      "Website lengkap 8 halaman",
      "E-commerce sederhana",
      "Sistem booking",
      "Maintenance 6 bulan",
      "Optimasi performa",
    ],
    cta: "Konsultasi",
    popular: false,
  },
];

const STATISTIK = [
  { value: "12500+", label: "UMKM terbantu" },
  { value: "4", label: "minggu rata-rata pengerjaan" },
  { value: "100%", label: "responsif di semua layar" },
  { value: "3", label: "bulan maintenance gratis" },
];

const PROSES = [
  {
    title: "Konsultasi",
    desc: "Kami dengarkan tujuan bisnis, target pelanggan, dan referensi yang Anda suka.",
  },
  {
    title: "Desain",
    desc: "Konsep tampilan dan struktur halaman dibuat sesuai identitas UMKM Anda.",
  },
  {
    title: "Development",
    desc: "Desain diubah menjadi HTML/CSS/JS yang cepat, rapi, dan responsif.",
  },
  {
    title: "Launch",
    desc: "Website diuji, diunggah, lalu Anda mendapat panduan dan maintenance.",
  },
];

const TESTIMONI = [
  {
    quote:
      "Landing page kami sekarang terlihat profesional dan enak dibuka di HP. Pelanggan jadi lebih percaya sebelum datang ke kedai.",
    name: "Bu Rina",
    role: "Kopi Senja",
  },
  {
    quote:
      "Website katalog batik kami sekarang rapi dan cepat. Prosesnya jelas, revisi juga tidak bertele-tele.",
    name: "Pak Andi",
    role: "Batik Loka",
  },
];

function CursorGlow() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const springX = useSpring(x, { stiffness: 90, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 90, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY, marginLeft: -240, marginTop: -240 }}
      className="pointer-events-none fixed left-0 top-0 -z-10 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(110,31,47,0.12),rgba(154,143,137,0.10)_42%,transparent_70%)] blur-2xl"
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E1F2F]">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1B1416] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-[#9A8F89]">{description}</p>
      )}
    </div>
  );
}

export default function HomePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Terima kasih ${form.name}! Kami akan segera menghubungi Anda mengenai proyek "${form.project}".`
    );
    setForm({ name: "", email: "", project: "" });
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F8F5F0] text-[#1B1416] antialiased">
      {/* ===================== Background gradient ===================== */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_0%,rgba(110,31,47,0.10),transparent_45%),radial-gradient(circle_at_85%_12%,rgba(154,143,137,0.12),transparent_40%),linear-gradient(180deg,#F8F5F0_0%,#F3EDE5_55%,#EFE7DD_100%)]"
      />

      <CursorGlow />

      {/* ===================== Navbar ===================== */}
      <header className="sticky top-0 z-50 border-b border-[#E3D9CD] bg-[#F8F5F0]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-10">
          <a href="#" className="text-lg font-bold tracking-tight text-[#1B1416]">
            Hy DesainWebKu
          </a>
          <nav className="hidden items-center gap-2 rounded-full border border-[#E3D9CD] bg-[#EDE6DD] px-2 py-1.5 text-sm font-medium text-[#1B1416]/70 backdrop-blur-md md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNav(e, link.id)}
                className="rounded-full px-4 py-1.5 transition-colors hover:bg-[#EDE6DD] hover:text-[#1B1416]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* ===================== Hero Section ===================== */}
        <PressureTypeHero
          eyebrow="Jasa desain HTML & frontend website"
          title="Desain Web"
          accent="Impianmu"
          description="Kami bantu UMKM, brand lokal, dan kreator punya landing page yang cepat, rapi, dan meyakinkan pembeli — dari desain HTML pertama sampai website siap online."
          primaryCta={{ label: "Mulai Sekarang", href: "#kontak" }}
          secondaryCta={{ label: "Lihat Portofolio", href: "#portofolio" }}
        />

        {/* ===================== Logos Strip ===================== */}
        <section className="border-y border-[#E3D9CD] py-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5 sm:px-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A8F89]">
              Dipercaya oleh
            </span>
            {["Kopi Nusantara", "Batik Loka", "Warung Makassar", "Mie Aceh Jamblang"].map(
              (nama) => (
                <span
                  key={nama}
                  className="flex items-center gap-1.5 text-sm text-[#1B1416]/70"
                >
                  <Star className="size-3.5 fill-sky-400 text-[#6E1F2F]" />
                  {nama}
                </span>
              )
            )}
          </div>
        </section>

        {/* ===================== Statistik ===================== */}
        <section className="border-b border-[#E3D9CD] py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 sm:grid-cols-4 sm:divide-x sm:divide-white/10 sm:px-10">
            {STATISTIK.map((item) => (
              <div key={item.label} className="text-center sm:px-6">
                <p className="text-3xl font-bold tracking-tight text-[#1B1416] sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-[#9A8F89]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== Layanan ===================== */}
        <section id="layanan" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-10">
            <SectionHeading
              eyebrow="Layanan"
              title="Dari ide sampai website siap jual"
              description="Tiga layanan utama untuk membantu UMKM terlihat profesional dan mudah ditemukan calon pelanggan."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {LAYANAN.map((layanan, index) => (
                <div
                  key={layanan.title}
                  className="group rounded-2xl border border-[#E3D9CD]/70 bg-[#EDE6DD] p-7 transition-colors hover:border-[#6E1F2F]/30 hover:bg-[#E4DACF]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="grid size-12 place-items-center rounded-2xl border border-[#E3D9CD] bg-gradient-to-br from-[#6E1F2F]/20 to-[#9A8F89]/10 text-[#6E1F2F]">
                      <layanan.icon className="size-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#9A8F89]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1B1416]">
                    {layanan.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A8F89]">
                    {layanan.desc}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {layanan.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-sm text-[#1B1416]/70"
                      >
                        <span className="size-1.5 rounded-full bg-[#6E1F2F]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== Portofolio ===================== */}
        <section id="portofolio" className="scroll-mt-24 border-t border-[#E3D9CD]/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-10">
            <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E1F2F]">
                  Portofolio
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1B1416] sm:text-4xl">
                  Contoh proyek yang pernah kami kerjakan
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#9A8F89]">
                Setiap proyek dimulai dari kebutuhan bisnis, bukan sekadar
                template yang sama untuk semua orang.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO.map((proyek) => (
                <article key={proyek.title} className="group">
                  <div className="relative h-56 overflow-hidden rounded-2xl border border-[#E3D9CD]">
                    <Image
                      src={proyek.img}
                      alt={proyek.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#6E1F2F]/40 via-transparent to-transparent" />
                  </div>
                  <div className="mt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E1F2F]">
                      {proyek.tag}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-[#1B1416]">
                      {proyek.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A8F89]">
                      {proyek.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== Proses ===================== */}
        <section id="proses" className="scroll-mt-24 border-t border-[#E3D9CD]/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-10">
            <SectionHeading
              eyebrow="Proses"
              title="Proses kerja yang jelas, tanpa drama"
              description="Anda tahu apa yang terjadi di setiap tahap, dari obrolan pertama sampai website online."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROSES.map((step, index) => (
                <div key={step.title} className="border-l-2 border-[#6E1F2F]/30 pl-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E1F2F]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#1B1416]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9A8F89]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== Paket ===================== */}
        <section id="paket" className="scroll-mt-24 border-t border-[#E3D9CD]/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-10">
            <SectionHeading
              eyebrow="Paket"
              title="Harga transparan, tanpa biaya kejutan"
              description="Pilih paket sesuai tahap bisnis Anda. Semua paket sudah termasuk desain dan development frontend."
            />
            <div className="grid items-start gap-6 md:grid-cols-3">
              {PAKET.map((paket) => (
                <div
                  key={paket.name}
                  className={
                    "relative rounded-2xl border p-7 transition-colors " +
                    (paket.popular
                      ? "border-[#6E1F2F]/40 bg-[#EDE6DD] shadow-[0_0_60px_-24px_rgba(110,31,47,0.55)]"
                      : "border-[#E3D9CD] bg-transparent hover:border-[#D9CFC2]")
                  }
                >
                  {paket.popular && (
                    <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-[#6E1F2F] to-[#9A8F89] px-3 py-1 text-xs font-semibold text-[#1B1416]">
                      Paling populer
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-[#1B1416]">
                    {paket.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#9A8F89]">{paket.target}</p>
                  <p className="mt-5 text-3xl font-bold tracking-tight text-[#1B1416]">
                    {paket.price}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {paket.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-[#1B1416]/70"
                      >
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#6E1F2F]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <LiquidButton
                      variant={paket.popular ? "light" : "glass"}
                      size="sm"
                      onClick={() => scrollTo("kontak")}
                      className="w-full"
                    >
                      {paket.cta}
                    </LiquidButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== Testimoni ===================== */}
        <section className="border-t border-[#E3D9CD]/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-10">
            <SectionHeading
              eyebrow="Testimoni"
              title="Kata mereka yang sudah online"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {TESTIMONI.map((item) => (
                <figure
                  key={item.name}
                  className="border-t border-[#E3D9CD] pt-6"
                >
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-sky-400 text-[#6E1F2F]"
                      />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-[#1B1416]">
                    &quot;{item.quote}&quot;
                  </p>
                  <footer className="mt-6 text-sm">
                    <span className="font-semibold text-[#1B1416]">{item.name}</span>
                    <span className="text-[#9A8F89]"> — {item.role}</span>
                  </footer>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== CTA ===================== */}
        <section className="px-5 py-20 sm:px-10">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#E3D9CD] bg-gradient-to-br from-[#6E1F2F]/15 via-[#9A8F89]/10 to-transparent px-6 py-16 text-center sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-[#6E1F2F]/20 blur-[100px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-[#6E1F2F]/25 blur-[100px]"
            />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-[#1B1416] sm:text-4xl">
                Siap punya website bisnis impianmu?
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#1B1416]/70">
                Ceritakan kebutuhan UMKM Anda. Kami bantu pilih paket yang
                paling masuk akal, tanpa memaksa fitur yang tidak Anda butuhkan.
              </p>
              <div className="mt-8 flex justify-center">
                <LiquidButton
                  variant="light"
                  size="lg"
                  onClick={() => scrollTo("kontak")}
                  className="inline-flex items-center gap-2"
                >
                  Mulai Proyek <ArrowRight className="size-4" />
                </LiquidButton>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== Kontak ===================== */}
        <section id="kontak" className="scroll-mt-24 border-t border-[#E3D9CD]/70 py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-10 md:grid-cols-2 md:gap-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E1F2F]">
                Kontak
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1B1416] sm:text-4xl">
                Ceritakan proyek Anda
              </h2>
              <p className="mt-4 leading-relaxed text-[#9A8F89]">
                Isi form singkat di bawah ini. Kami akan merespons maksimal
                1x24 jam pada hari kerja.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-[#6E1F2F]">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-medium text-[#1B1416]">
                    desainwebimpianmu.id
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-[#6E1F2F]">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-medium text-[#1B1416]">
                    Jl. Cimanuk No 26, Kota Garut, Indonesia
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-[#6E1F2F]">
                    <Phone className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-medium text-[#1B1416]">
                    (+62) 812-3456-7890
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-[#6E1F2F]">
                    <Camera className="size-5" aria-hidden />
                  </span>
                  <a
                    href="https://instagram.com/hydesainwebku"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#1B1416] underline underline-offset-4 hover:text-[#1B1416]"
                  >
                    @hydesainwebku
                  </a>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3 border-l-2 border-[#6E1F2F]/40 pl-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9A8F89]">
                    Jam operasional
                  </p>
                  <p className="text-sm font-medium text-[#1B1416]">
                    Senin–Sabtu, 09.00–19.00 WIB
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E3D9CD] bg-[#EDE6DD] p-6 sm:p-8"
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-[#1B1416]"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    placeholder="Nama lengkap"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E3D9CD] bg-[#F8F5F0] px-4 py-3 text-[#1B1416] placeholder:text-[#9A8F89] outline-none transition focus:border-[#6E1F2F]/60 focus:ring-2 focus:ring-[#6E1F2F]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#1B1416]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="contoh@umkm.id"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E3D9CD] bg-[#F8F5F0] px-4 py-3 text-[#1B1416] placeholder:text-[#9A8F89] outline-none transition focus:border-[#6E1F2F]/60 focus:ring-2 focus:ring-[#6E1F2F]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="project"
                    className="mb-2 block text-sm font-medium text-[#1B1416]"
                  >
                    Jenis Proyek
                  </label>
                  <select
                    id="project"
                    name="project"
                    required
                    value={form.project}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E3D9CD] bg-[#F8F5F0] px-4 py-3 text-[#1B1416] outline-none transition focus:border-[#6E1F2F]/60 focus:ring-2 focus:ring-[#6E1F2F]/20 [&>option]:bg-[#EDE6DD] [&>option]:text-[#1B1416]"
                  >
                    <option value="">-- Pilih jenis proyek --</option>
                    <option value="landing-page">Landing Page UMKM</option>
                    <option value="frontend">Frontend Website</option>
                    <option value="redesign">Redesign &amp; Maintenance</option>
                  </select>
                </div>
                <LiquidButton
                  type="submit"
                  variant="default"
                  size="lg"
                  className="w-full"
                >
                  Kirim Pesan
                </LiquidButton>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* ===================== Footer ===================== */}
      <footer className="border-t border-[#E3D9CD] bg-[#EDE6DD] py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <a href="#" className="text-lg font-bold tracking-tight text-[#1B1416]">
                Hy DesainWebKu
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A8F89]">
                Studio desain dan frontend website untuk UMKM, brand lokal, dan
                kreator Indonesia. Dibuat dengan hati untuk bisnis yang sedang
                tumbuh.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-[#1B1416]">
                Navigasi
              </h4>
              <ul className="space-y-2 text-sm text-[#9A8F89]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNav(e, link.id)}
                      className="transition-colors hover:text-[#1B1416]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-[#1B1416]">
                Info Lebih Lanjut
              </h4>
              <p className="text-sm text-[#9A8F89]">desainwebimpianmu.id</p>
              <a
                href="https://instagram.com/hydesainwebku"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center gap-2 text-sm text-[#9A8F89] transition-colors hover:text-[#1B1416]"
              >
                <Camera className="size-4" aria-hidden />
                @hydesainwebku
              </a>
              <p className="mt-4 text-xs text-[#9A8F89]">
                Senin–Sabtu, 09.00–19.00 WIB
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#E3D9CD] pt-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A8F89]">
                  Owner &amp; Founder
                </p>
                <p className="mt-2 text-lg font-medium text-[#1B1416]">
                  Haikal Muhamad Sabqi
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-sm text-[#9A8F89]">
                  © 2026 Hy DesainWebKu. Semua hak cipta dilindungi.
                </p>
                <p className="mt-1 text-xs text-[#9A8F89]">
                  Dibuat dengan dedikasi untuk UMKM Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

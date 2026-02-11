import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { LangSetter } from "@/components/layout/LangSetter/LangSetter";
import { isLocale } from "@/lib/i18n";

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }
  return (
    <>
      <LangSetter lang={lang} />
      <Header locale={lang} />
      {children}
      <Footer locale={lang} />
    </>
  );
}

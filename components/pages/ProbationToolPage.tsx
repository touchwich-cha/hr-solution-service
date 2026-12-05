import Link from "next/link";
import { brand, pageSeo, siteUrl, type Locale } from "@/app/site-data";
import { getFwProduct, priceLine } from "@/app/catalog-data";
import { breadcrumbJsonLd } from "@/app/seo";
import { probationTool } from "@/app/tools-data";
import { JsonLd } from "@/components/shared/JsonLd";
import { CtaBlock } from "@/components/rd/Blocks";
import { ProbationCalculator } from "@/components/tools/ProbationCalculator";

// Free probation day calculator (Thai only, like the articles). Law text: Labour Protection Act B.E. 2541,
// sections 17, 17/1, 19, 20, 118 — quoted in `app/tools-data.ts` and checked against the act.

export function ProbationToolPage({ locale }: { locale: Locale }) {
  const tool = probationTool;
  const url = `${siteUrl}/th/${tool.path}`;
  const product = getFwProduct("probation");

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.description,
    url,
    inLanguage: "th",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "THB" },
    provider: { "@type": "Organization", name: brand.name, url: siteUrl },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd(locale, pageSeo[""].crumb[locale], [{ name: tool.crumb, path: tool.path }])} />
      <header className="rd-intro">
        <div className="rd-wrap rd-art-head" lang="th">
          <div className="rd-eyebrow rd-mono">เครื่องมือฟรี · HR</div>
          <h1 className="rd-art-title">{tool.h1}</h1>
          <p className="rd-art-meta rd-mono">{tool.lead}</p>
        </div>
      </header>

      <article className="rd-wrap rd-art" lang="th">
        <ProbationCalculator />

        <div className="rd-answer">
          <span className="rd-mono rd-acc">คำตอบสั้น</span>
          <p>{tool.answer}</p>
        </div>

        {tool.faq.map((item) => (
          <section key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </section>
        ))}

        <section className="rd-sources">
          <h2>แหล่งอ้างอิง</h2>
          <ul>{tool.sources.map((source) => <li key={source}>{source}</li>)}</ul>
          <p className="rd-note-line">เครื่องมือนี้คำนวณตามตัวบทกฎหมายเพื่อช่วยวางแผน ไม่ใช่คำปรึกษากฎหมาย กรณีจริงควรตรวจสัญญาจ้าง ข้อบังคับบริษัท และปรึกษานิติกร</p>
        </section>

        {product && (
          <Link href={`/${locale}/products/${product.slug}`} className="rd-art-cta">
            <span>มีพนักงานทดลองงานหลายคน? ให้ระบบนับวันและเตือน HR กับหัวหน้าก่อนถึงรอบประเมินอัตโนมัติ</span>
            <b className="rd-mono">{priceLine(product, "th")}</b>
            <span className="rd-circ sm" aria-hidden="true">↗</span>
          </Link>
        )}
      </article>

      <CtaBlock locale={locale} />
    </main>
  );
}

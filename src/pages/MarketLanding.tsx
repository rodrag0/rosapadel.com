import { useEffect } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/rosa/Navbar";
import Footer from "@/components/rosa/Footer";
import ContactCTA from "@/components/rosa/ContactCTA";
import MarketLinks from "@/components/rosa/MarketLinks";
import { useLanguage } from "@/components/rosa/LanguageProvider";
import { INVICTO_POSTER, INVICTO_PREVIEW, withMarketContext, type MarketPage } from "@/lib/markets";
import { RosaWordmark } from "@/components/rosa/ProductTitle";
import { courtsideCopy } from "@/lib/courtsideCopy";

export default function MarketLanding({ market }: { market: MarketPage }) {
  const { setLanguage, copy } = useLanguage();
  useEffect(() => { setLanguage(market.language); }, [market.language, setLanguage]);
  const products = [
    { name: "vision", body: market.vision, path: "/products/vision", image: "/images/products/rosa-vision-court.webp" },
    { name: "portable", body: market.portable, path: "/products/portable", image: "/images/products/rosa-portable.webp" },
  ];
  return <main className="courtside-home market-page" lang={market.locale}>
    <Navbar />
    <header className="market-hero">
      <img src="/images/courtside/invicto-court.webp" alt={courtsideCopy[market.language].hero.alt} width="1280" height="1707" fetchPriority="high" />
      <div className="studio-container"><h1>{market.heading}</h1></div>
      <p>{market.language === "de" ? "Invicto Pádel · Mexiko" : "Invicto Pádel · México"}</p>
    </header>
    <section className="market-intro studio-container">
      <p>{market.intro}</p>
      <div className="studio-actions">
        <a className="studio-button" href="#contact">{market.cta}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="studio-link" href="#match-proof">{market.watch}<ArrowDown size={17} aria-hidden="true" /></a>
      </div>
    </section>
    <section id="match-proof" className="market-proof studio-container">
      <div><h2>{market.proofTitle}</h2><p>{market.proofBody}</p></div>
      <figure>
        <video src={INVICTO_PREVIEW} poster={INVICTO_POSTER} width="1280" height="720" controls playsInline preload="none" aria-label={market.proofTitle} />
        <figcaption>{market.proofCaption}</figcaption>
      </figure>
    </section>
    <section id="how-it-works" className="market-workflow studio-container">
      <h2>{market.workflowTitle}</h2>
      <ol>{market.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
    </section>
    <section className="market-products studio-container">
      <h2>{market.productsTitle}</h2>
      <div>{products.map((product) => <article key={product.path}>
        <a href={withMarketContext(product.path, market)}><img src={product.image} width="1600" height="900" loading="lazy" alt={"rosa " + product.name} /></a>
        <h3><a href={withMarketContext(product.path, market)}><span className="market-product-label"><RosaWordmark className="market-product-wordmark" />{product.name}</span><ArrowUpRight size={20} aria-hidden="true" /></a></h3>
        <p>{product.body}</p>
      </article>)}</div>
      <p className="market-qualification">{market.scope}</p>
      <div className="market-events"><p>{market.events}</p><a className="studio-link" href={withMarketContext("/tournament-management", market)}>{copy.nav.newTab}<ArrowUpRight size={17} aria-hidden="true" /></a></div>
    </section>
    <section className="market-faq studio-container">
      <h2>{market.faqTitle}</h2>
      <div>{market.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
    </section>
    <ContactCTA key={market.code} market={market} />
    <MarketLinks currentPath={market.path} />
    <Footer />
  </main>;
}

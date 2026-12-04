import { ArrowUpRight } from "lucide-react";
import { marketPages } from "@/lib/markets";
import { useLanguage } from "./LanguageProvider";

export default function MarketLinks({ currentPath }: { currentPath?: string }) {
  const { language } = useLanguage();
  const heading = { en: "ROSA for your club, in your country", es: "ROSA para tu club, en tu país", de: "ROSA für deinen Club, in deinem Land" }[language];
  return <nav className="market-links studio-container" aria-label={heading}>
    <h2>{heading}</h2>
    <div>{marketPages.map((market) => <a key={market.code} href={market.path} hrefLang={market.locale} aria-current={market.path === currentPath ? "page" : undefined}>
      {market.name}<ArrowUpRight size={17} aria-hidden="true" />
    </a>)}</div>
  </nav>;
}

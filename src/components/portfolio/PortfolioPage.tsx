import { Hero } from "./sections/Hero";
import { Work } from "./sections/Work";
import { About, Skills } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Contact } from "./sections/Contact";
import { CertificatesPreview } from "./Certificates";
import { PageTransition } from "./Reveal";
export function PortfolioPage() {
  return <PageTransition><Hero /><Work number="01" /><About number="02" /><Skills number="03" /><Experience number="04" /><CertificatesPreview number="05" /><Contact number="06" /></PageTransition>;
}

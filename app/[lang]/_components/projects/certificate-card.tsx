import Image from "next/image";

import type { Certificate, Dictionary } from "@/content/schema";
import { withBasePath } from "@/lib/paths";

import { ExternalLink } from "../external-link";

type CertificateCardProps = {
  certificate: Certificate;
  labels: Dictionary["projects"]["labels"];
  opensInNewTab: string;
};

/** Mesma grade dos projetos: 1, 2 ou 3 colunas. */
const IMAGE_SIZES = "(min-width: 1024px) 23rem, (min-width: 640px) 50vw, 100vw";

/** Card de certificado: a imagem do certificado, o título, quem emitiu e o link do original. */
export function CertificateCard({ certificate, labels, opensInNewTab }: CertificateCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground transition-colors duration-250 hover:border-violet-light/60">
      <Image
        src={withBasePath(certificate.image.src)}
        alt={certificate.image.alt}
        width={certificate.image.width}
        height={certificate.image.height}
        sizes={IMAGE_SIZES}
        className="aspect-16/10 w-full border-b border-border bg-white object-contain"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lead font-bold text-balance">{certificate.title}</h3>
        <p className="mt-1 text-label text-pretty text-muted-foreground">{certificate.issuer}</p>
        {certificate.description ? (
          <p className="mt-3 text-label text-pretty">{certificate.description}</p>
        ) : null}
        {certificate.href ? (
          <ExternalLink
            href={certificate.href}
            opensInNewTab={opensInNewTab}
            className="mt-auto pt-3 text-label"
          >
            {labels.viewCertificate}
          </ExternalLink>
        ) : null}
      </div>
    </article>
  );
}

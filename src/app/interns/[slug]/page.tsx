import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import hamidImage from "./hamid.png";
import hashimImage from "./hashim.png";

const certificates = [
  {
    slug: "hashim",
    name: "Mohd Hasim",
    enrollmentNumber: "242900480008",
    image: hashimImage,
  },
  {
    slug: "hamid",
    name: "Hamid Khan",
    enrollmentNumber: "242900480022",
    image: hamidImage,
  },
];

type CertificatePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return certificates.map(({ slug }) => ({ slug }));
}

function getCertificate(slug: string) {
  const certificate = certificates.find((entry) => entry.slug === slug);
  if (!certificate) notFound();
  return certificate;
}

export async function generateMetadata({
  params,
}: CertificatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { name } = getCertificate(slug);
  const title = `${name} — Internship Certificate`;

  return {
    title,
    description: `Falcons internship certificate for ${name}.`,
    openGraph: { title, siteName: "Falcons" },
    robots: { index: false },
  };
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const { slug } = await params;
  const { name, enrollmentNumber, image } = getCertificate(slug);
  const description =
    `Falcons Internship Certificate for ${name}, BCA 5th Semester, YMD College, Nuh, Gurugram University. ` +
    `Enrollment No. ${enrollmentNumber}. Completed the internship as a Web Development Intern from 1 June 2026 to 30 July 2026. ` +
    "Kasim, Founder. Alterations invalidate this certificate. For verification, email info@teamfalcon.in.";

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-12 pt-28 text-center sm:px-6 sm:pt-32">
      <h1 className="sr-only">{name} — Internship Certificate</h1>
      <Image src={image} alt={description} className="h-auto w-full" loading="eager" />
      <a
        href={image.src}
        className="mt-5 inline-block rounded-sm text-sm text-[#e2e2e2] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        View full-size certificate
      </a>
    </section>
  );
}

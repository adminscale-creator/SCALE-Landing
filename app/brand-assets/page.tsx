import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Official Brand Assets | SCALE Growth Partners",
  description:
    "Download the official SCALE logos, brand marks, social profile image, color palette, and website color tokens.",
  alternates: { canonical: "/brand-assets" },
  robots: { index: true, follow: true },
};

const logoAssets = [
  {
    name: "Primary Horizontal Logo",
    description: "Default logo for white, cloud, and other light backgrounds.",
    preview: "/brand-assets/scale-logo-primary.svg",
    previewClass: "brand-asset-preview--light",
    downloads: [
      ["SVG", "/brand-assets/scale-logo-primary.svg"],
      ["PNG", "/brand-assets/scale-logo-primary.png"],
    ],
  },
  {
    name: "Reversed Horizontal Logo",
    description: "Light logo created for midnight navy and other dark backgrounds.",
    preview: "/brand-assets/scale-logo-reversed.svg",
    previewClass: "brand-asset-preview--dark",
    downloads: [
      ["SVG", "/brand-assets/scale-logo-reversed.svg"],
      ["PNG", "/brand-assets/scale-logo-reversed.png"],
    ],
  },
  {
    name: "One-Color Navy Logo",
    description: "Simplified version for documents, printing, and restricted-color use.",
    preview: "/brand-assets/scale-logo-navy.svg",
    previewClass: "brand-asset-preview--light",
    downloads: [
      ["SVG", "/brand-assets/scale-logo-navy.svg"],
      ["PNG", "/brand-assets/scale-logo-navy.png"],
    ],
  },
];

const markAssets = [
  {
    name: "Primary Brand Mark",
    description: "Transparent icon for compact layouts, profile images, and graphic accents.",
    preview: "/brand-assets/scale-mark-primary.svg",
    previewClass: "brand-asset-preview--mist brand-asset-preview--square",
    downloads: [
      ["SVG", "/brand-assets/scale-mark-primary.svg"],
      ["PNG", "/brand-assets/scale-mark-primary.png"],
    ],
  },
  {
    name: "Light Brand Mark",
    description: "Transparent light mark for deep navy, photography, or dark video frames.",
    preview: "/brand-assets/scale-mark-white.svg",
    previewClass: "brand-asset-preview--dark brand-asset-preview--square",
    downloads: [
      ["SVG", "/brand-assets/scale-mark-white.svg"],
      ["PNG", "/brand-assets/scale-mark-white.png"],
    ],
  },
  {
    name: "Social Profile Image",
    description: "Ready-to-use 1024 × 1024 profile image with a midnight navy background.",
    preview: "/brand-assets/scale-social-profile.svg",
    previewClass: "brand-asset-preview--mist brand-asset-preview--square",
    downloads: [
      ["SVG", "/brand-assets/scale-social-profile.svg"],
      ["PNG", "/brand-assets/scale-social-profile.png"],
    ],
  },
];

const colors = [
  { name: "Deep Navy", hex: "#07182E", className: "brand-swatch--deep-navy" },
  { name: "Midnight Navy", hex: "#0B2745", className: "brand-swatch--navy" },
  { name: "Professional Blue", hex: "#4779A8", className: "brand-swatch--blue" },
  { name: "Sky", hex: "#8AC7E6", className: "brand-swatch--sky" },
  { name: "Aqua", hex: "#79C4C8", className: "brand-swatch--aqua" },
  { name: "Periwinkle", hex: "#9FA8D9", className: "brand-swatch--periwinkle" },
  { name: "Champagne", hex: "#D8B66F", className: "brand-swatch--champagne" },
  { name: "Mist", hex: "#E8F2F7", className: "brand-swatch--mist" },
  { name: "Cloud", hex: "#F7FAFC", className: "brand-swatch--cloud" },
  { name: "White", hex: "#FFFFFF", className: "brand-swatch--white" },
  { name: "Slate", hex: "#536A7F", className: "brand-swatch--slate" },
];

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16" />
    </svg>
  );
}

function DownloadLink({ label, href }: { label: string; href: string }) {
  return (
    <a className="brand-download-link" href={href} download>
      <DownloadIcon /> Download {label}
    </a>
  );
}

function AssetCard({
  asset,
}: {
  asset: (typeof logoAssets)[number] | (typeof markAssets)[number];
}) {
  return (
    <article className="brand-asset-card">
      <div className={`brand-asset-preview ${asset.previewClass}`}>
        <Image
          src={asset.preview}
          alt={`${asset.name} preview`}
          width={1024}
          height={asset.previewClass.includes("square") ? 1024 : 320}
          sizes="(max-width: 580px) 90vw, (max-width: 1080px) 45vw, 30vw"
        />
      </div>
      <div className="brand-asset-card__copy">
        <h3>{asset.name}</h3>
        <p>{asset.description}</p>
        <div className="brand-download-links">
          {asset.downloads.map(([label, href]) => (
            <DownloadLink key={href} label={label} href={href} />
          ))}
        </div>
      </div>
    </article>
  );
}

export default function BrandAssetsPage() {
  return (
    <main className="brand-kit-page">
      <header className="brand-kit-header">
        <div className="shell brand-kit-header__inner">
          <Link href="/" aria-label="Return to the SCALE website">
            <Image
              src="/brand-assets/scale-logo-reversed.svg"
              alt="SCALE Growth Partners"
              width={245}
              height={77}
              sizes="245px"
              priority
            />
          </Link>
          <Link href="/">Return to Website</Link>
        </div>
      </header>

      <section className="brand-kit-hero">
        <div className="shell brand-kit-hero__grid">
          <div>
            <p className="eyebrow eyebrow--light">Official SCALE brand library</p>
            <h1>Everything You Need to Use the SCALE Brand Consistently.</h1>
            <p>
              Download approved logos, profile marks, the expanded color system, and ready-to-use website
              color tokens. SVG files scale cleanly for design work; PNG files are prepared for everyday use.
            </p>
            <a className="button button--copper" href="/brand-assets/SCALE-Brand-Kit.zip" download>
              <DownloadIcon /> Download the Complete Brand Kit
            </a>
          </div>
          <div className="brand-kit-hero__mark" aria-hidden="true">
            <Image
              src="/brand-assets/scale-mark-white.svg"
              alt=""
              width={560}
              height={560}
              sizes="(max-width: 880px) 0px, 40vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="brand-kit-section">
        <div className="shell">
          <div className="brand-kit-section__heading">
            <div>
              <p className="eyebrow">Logo lockups</p>
              <h2>Choose the version that fits the background.</h2>
            </div>
            <p>
              Use the primary logo most often. The reversed version is for dark backgrounds, while the navy
              version supports simple documents and limited-color production.
            </p>
          </div>
          <div className="brand-asset-grid brand-asset-grid--logos">
            {logoAssets.map((asset) => <AssetCard asset={asset} key={asset.name} />)}
          </div>
        </div>
      </section>

      <section className="brand-kit-section brand-kit-section--marks">
        <div className="shell">
          <div className="brand-kit-section__heading">
            <div>
              <p className="eyebrow">Marks and social profiles</p>
              <h2>Compact assets for places the full logo cannot fit.</h2>
            </div>
            <p>
              The standalone mark works well for avatars, watermarks, icons, and small placements. Use the
              prepared social image when a platform requires a square file.
            </p>
          </div>
          <div className="brand-asset-grid brand-asset-grid--marks">
            {markAssets.map((asset) => <AssetCard asset={asset} key={asset.name} />)}
          </div>
          <div className="brand-favicon-download">
            <span>Need a browser or app icon?</span>
            <DownloadLink label="favicon SVG" href="/brand-assets/scale-favicon.svg" />
            <DownloadLink label="512px favicon PNG" href="/brand-assets/scale-favicon-512.png" />
          </div>
        </div>
      </section>

      <section className="brand-kit-section brand-kit-section--colors">
        <div className="shell">
          <div className="brand-kit-section__heading">
            <div>
              <p className="eyebrow eyebrow--light">Expanded color system</p>
              <h2>Professional blues with flexible supporting accents.</h2>
            </div>
            <p>
              Deep Navy, Midnight Navy, Professional Blue, and White anchor the brand. The lighter accents add
              depth selectively while preserving SCALE&apos;s confident, modern tone.
            </p>
          </div>
          <div className="brand-color-grid">
            {colors.map((color) => (
              <article className={`brand-swatch ${color.className}`} key={color.hex}>
                <span>{color.name}</span>
                <strong>{color.hex}</strong>
              </article>
            ))}
          </div>
          <div className="brand-palette-downloads">
            <DownloadLink label="palette PNG" href="/brand-assets/scale-color-palette.png" />
            <DownloadLink label="palette SVG" href="/brand-assets/scale-color-palette.svg" />
            <DownloadLink label="color reference" href="/brand-assets/scale-brand-colors.txt" />
            <DownloadLink label="CSS tokens" href="/brand-assets/scale-brand-tokens.css" />
          </div>
        </div>
      </section>

      <section className="brand-kit-section brand-kit-section--guidelines">
        <div className="shell brand-guidelines-grid">
          <div>
            <p className="eyebrow">Quick usage guide</p>
            <h2>Keep the brand recognizable wherever it appears.</h2>
          </div>
          <ol>
            <li>Do not stretch, rotate, recolor, or add effects to the logo.</li>
            <li>Keep clear space around the logo equal to at least half the brand-mark height.</li>
            <li>Use the primary logo on light surfaces and the reversed logo on dark surfaces.</li>
            <li>Let navy and professional blue lead; use supporting accents selectively.</li>
            <li>Use Manrope for headings and Inter for body copy when those fonts are available.</li>
          </ol>
        </div>
      </section>

      <footer className="brand-kit-footer">
        <div className="shell">
          <p>SCALE Brand Kit • Updated August 2026</p>
          <Link href="/">Return to workwithscale.com</Link>
        </div>
      </footer>
    </main>
  );
}

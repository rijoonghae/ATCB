"use client";

import dynamic from "next/dynamic";

// react-fast-marquee hanya menyediakan build CommonJS (`exports.default = Marquee`).
// Saat di-bundle, module namespace-nya jadi `{ default: { default: Marquee } }`,
// sehingga default import dipakai sebagai object dan React melempar
// "Element type is invalid". Interop di bawah membuka kedua lapis tersebut.
type MarqueeComponent = React.ComponentType<
  React.ComponentProps<"div"> & {
    autoFill?: boolean;
    speed?: number;
    gradient?: boolean;
    gradientColor?: string;
  }
>;

const Marquee = dynamic(
  () =>
    import("react-fast-marquee").then((mod) => {
      const cjs = mod as unknown as { default?: unknown };
      const first = cjs.default as { default?: unknown } | undefined;
      return (first?.default ?? cjs.default ?? mod) as MarqueeComponent;
    }),
  { ssr: false },
);

export default function ArchiveMarquee() {
  return (
    <Marquee autoFill speed={65} gradient={false} gradientColor="#FFD900">
      <span className="pr-3.5">ALL THE CITIES BURNED&nbsp;&nbsp; ‡</span>
    </Marquee>
  );
}

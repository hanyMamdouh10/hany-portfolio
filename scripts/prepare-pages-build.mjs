// Prepares the Next.js project for a static build served by GitHub Pages.
// The site lives at https://hanymamdouh10.github.io/hany-portfolio/, so every
// asset URL needs that base path. The source tree stays configured for a normal
// server build (next build / npm start); this script only runs inside CI.
import { readFileSync, writeFileSync } from "node:fs";

const BASE_PATH = "/hany-portfolio";

function edit(file, fn) {
  const before = readFileSync(file, "utf8");
  const after = fn(before);
  if (after === before) {
    console.log(`already patched: ${file}`);
    return;
  }
  writeFileSync(file, after);
  console.log(`patched ${file}`);
}

edit("next.config.ts", (s) => {
  if (s.includes('output: "export"')) return s;
  return s
    .replace(
      "const nextConfig: NextConfig = {",
      `const nextConfig: NextConfig = {\n  output: "export",\n  basePath: "${BASE_PATH}",\n  images: { unoptimized: true },`
    )
    .replace("  cacheComponents: true,", "  cacheComponents: false,")
    .replace("  partialPrefetching: true,\n", "");
});

// Image and metadata routes must be prerendered at build time for a static export.
for (const file of ["src/app/icon.tsx", "src/app/opengraph-image.tsx", "src/app/robots.ts"]) {
  edit(file, (s) =>
    s.includes('export const dynamic = "force-static"')
      ? s
      : s.replace(/^(import .*\n)/, `$1\nexport const dynamic = "force-static";\n`)
  );
}

// Hardcoded absolute asset paths need the base path too.
edit("src/components/Hero.tsx", (s) =>
  s.includes(`"${BASE_PATH}/hany.jpeg"`) ? s : s.replace('src="/hany.jpeg"', `src="${BASE_PATH}/hany.jpeg"`)
);
edit("src/data/portfolio.ts", (s) =>
  s.includes(`"${BASE_PATH}/Hany-Mamdouh-CV.pdf"`)
    ? s
    : s.replace('cvPath: "/Hany-Mamdouh-CV.pdf"', `cvPath: "${BASE_PATH}/Hany-Mamdouh-CV.pdf"`)
);

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site in ./out, uploaded to OCF's public_html.
  output: "export",
  // Static export can't use the Next image optimizer; images are served as-is.
  images: { unoptimized: true },
  // Emit /route/index.html so clean URLs work on OCF's Apache.
  trailingSlash: true,
};

export default nextConfig;

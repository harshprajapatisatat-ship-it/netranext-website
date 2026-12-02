/** Fully static site: `next build` writes plain HTML/CSS/JS to ./out */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;

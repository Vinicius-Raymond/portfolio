const supabaseHost = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://rgwpnvjrwufmzaapsgoi.supabase.co").hostname;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }, { protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] },
};
export default nextConfig;

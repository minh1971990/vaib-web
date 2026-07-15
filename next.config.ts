import type { NextConfig } from "next";

const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const bunnyCdnHostname = process.env.NEXT_PUBLIC_BUNNY_STREAM_CDN_HOSTNAME?.trim();

const remotePatterns: NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
> = [];

if (supabaseHostname) {
  remotePatterns.push(
    {
      protocol: "https",
      hostname: supabaseHostname,
      pathname: "/storage/v1/object/public/**",
    },
    {
      protocol: "https",
      hostname: supabaseHostname,
      pathname: "/storage/v1/object/sign/**",
    },
  );
}

if (bunnyCdnHostname) {
  remotePatterns.push({
    protocol: "https",
    hostname: bunnyCdnHostname,
    pathname: "/**/thumbnail.jpg",
  });
}

const nextConfig: NextConfig = {
  images: remotePatterns.length > 0 ? { remotePatterns } : undefined,
};

export default nextConfig;

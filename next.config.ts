import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Bundles the request config (src/i18n/request.ts) and enables next-intl's
// Server Component support. See wiki 17 (Lokalizasyon ve Dil Desteği).
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {/* config options here */};

export default withNextIntl(nextConfig);

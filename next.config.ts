import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    experimental: {
        browserDebugInfoInTerminal: true,
        devtoolSegmentExplorer: true, // Explore route composition and segment overrides via DevTools

        // reactCompiler: true,

        // In the summer Next.js 16 beta will be released, the features that are enabled now have
        // significant cache improvements that are really useful for PME. The pro's are just too big to
        // ignore for now, even if that means having to migrate to changed API's in the comming months.
        // dynamicIO: true, // will be renamed to cacheComponents in Next.js 16
        useCache: true,
        clientSegmentCache: true, // Activate new client-side router improvements
        ppr: 'incremental',
    },
    output: "standalone",
    cacheHandler: require.resolve('./cache-handler.js'),
    cacheMaxMemorySize: 0, // disable default in-memory caching
};

export default nextConfig;

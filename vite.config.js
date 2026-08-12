// import { vitePlugin as remix } from "@remix-run/dev";
// import { defineConfig } from "vite";

// export default defineConfig({
//   plugins: [
//     remix({
//       future: {
//         v3_fetcherPersist: true,
//         v3_relativeSplatPath: true,
//         v3_throwAbortReason: true,
//         v3_singleFetch: true,
//         v3_lazyRouteDiscovery: true,
//       },
//     }),
//   ],
//   // server: {
//   //   hmr: {
//   //     overlay: false
//   //   }
//   // }
// });

import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

function staticAssetCachePlugin() {
  return {
    name: "static-asset-cache-plugin",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && /\.(avif|webp|png|jpg|jpeg|svg|gif|ico|woff2?|ttf|otf|eot)$/i.test(req.url)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && /\.(avif|webp|png|jpg|jpeg|svg|gif|ico|woff2?|ttf|otf|eot)$/i.test(req.url)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  
  return {
    plugins: [
      staticAssetCachePlugin(),
      remix({
        future: {
          v3_fetcherPersist: true,
          v3_relativeSplatPath: true,
          v3_throwAbortReason: true,
          v3_singleFetch: true,
          v3_lazyRouteDiscovery: true,
        },
      }),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./app", import.meta.url)),
      },
    },
    optimizeDeps: {
      include: ["gsap", "gsap/ScrollTrigger"],
    },
    build: {
      sourcemap: false, // Disable sourcemaps for production build to avoid SSR issues
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: undefined,
          sourcemap: false, // Explicitly disable sourcemaps in rollup output
        },
        onwarn: (warning, warn) => {
          // Suppress sourcemap warnings
          if (warning.code === 'SOURCEMAP_ERROR') return;
          warn(warning);
        },
      },
    },
    ssr: {
      noExternal: ["@tiptap/react", "@tiptap/pm", "@tiptap/core", "@tiptap/starter-kit"],
      // Disable sourcemaps for SSR build
      rollupOptions: {
        output: {
          sourcemap: false,
        },
        onwarn: (warning, warn) => {
          // Suppress sourcemap warnings for SSR
          if (warning.code === 'SOURCEMAP_ERROR') return;
          warn(warning);
        },
      },
    },
    // Only apply production-specific configuration when building
    ...(isProduction && {
      define: {
        'process.env.NODE_ENV': '"production"',
      },
    }),
  };
});
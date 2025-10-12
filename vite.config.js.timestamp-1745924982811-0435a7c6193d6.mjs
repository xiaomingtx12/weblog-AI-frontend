// vite.config.js
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/vite/dist/node/index.js";
import vue from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import AutoImport from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/unplugin-auto-import/dist/vite.js";
import Components from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/unplugin-vue-components/dist/vite.js";
import { ElementPlusResolver } from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/unplugin-vue-components/dist/resolvers.js";
import ViteCompressionPlugin from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/vite-plugin-compression/dist/index.mjs";
import { visualizer } from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/rollup-plugin-visualizer/dist/plugin/index.js";
import importToCDN from "file:///D:/spring_project/weblog/weblog-vue3/node_modules/vite-plugin-cdn-import/dist/index.js";
var __vite_injected_original_import_meta_url = "file:///D:/spring_project/weblog/weblog-vue3/vite.config.js";
var vite_config_default = defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver()]
    }),
    ViteCompressionPlugin({
      filter: /\.(js|css)$/i,
      // 只压缩 js 和 css 文件
      threshold: 1024,
      // 只压缩大于 1KB 的文件
      algorithm: "gzip",
      // 使用 gzip 算法
      ext: ".gz"
      // 压缩文件的扩展名
    }),
    importToCDN({
      modules: [
        {
          name: "echarts",
          var: "echarts",
          path: "https://cdn.bootcdn.net/ajax/libs/echarts/5.4.2/echarts.min.js"
        }
      ]
    }),
    visualizer()
    // 放到最后
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
    }
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxzcHJpbmdfcHJvamVjdFxcXFx3ZWJsb2dcXFxcd2VibG9nLXZ1ZTNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXHNwcmluZ19wcm9qZWN0XFxcXHdlYmxvZ1xcXFx3ZWJsb2ctdnVlM1xcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovc3ByaW5nX3Byb2plY3Qvd2VibG9nL3dlYmxvZy12dWUzL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgVVJMIH0gZnJvbSAnbm9kZTp1cmwnXG5cbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnXG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSdcblxuaW1wb3J0IEF1dG9JbXBvcnQgZnJvbSAndW5wbHVnaW4tYXV0by1pbXBvcnQvdml0ZSdcbmltcG9ydCBDb21wb25lbnRzIGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3ZpdGUnXG5pbXBvcnQgeyBFbGVtZW50UGx1c1Jlc29sdmVyIH0gZnJvbSAndW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvcmVzb2x2ZXJzJ1xuaW1wb3J0IFZpdGVDb21wcmVzc2lvblBsdWdpbiBmcm9tICd2aXRlLXBsdWdpbi1jb21wcmVzc2lvbidcbmltcG9ydCB7IHZpc3VhbGl6ZXIgfSBmcm9tICdyb2xsdXAtcGx1Z2luLXZpc3VhbGl6ZXInXG5pbXBvcnQgaW1wb3J0VG9DRE4gZnJvbSAndml0ZS1wbHVnaW4tY2RuLWltcG9ydCdcblxuLy8gaHR0cHM6Ly92aXRlLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBwbHVnaW5zOiBbXG4gICAgdnVlKCksXG4gICAgQXV0b0ltcG9ydCh7XG4gICAgICByZXNvbHZlcnM6IFtFbGVtZW50UGx1c1Jlc29sdmVyKCldLFxuICAgIH0pLFxuICAgIENvbXBvbmVudHMoe1xuICAgICAgcmVzb2x2ZXJzOiBbRWxlbWVudFBsdXNSZXNvbHZlcigpXSxcbiAgICB9KSxcbiAgICBWaXRlQ29tcHJlc3Npb25QbHVnaW4oe1xuICAgICAgZmlsdGVyOiAvXFwuKGpzfGNzcykkL2ksIC8vIFx1NTNFQVx1NTM4Qlx1N0YyOSBqcyBcdTU0OEMgY3NzIFx1NjU4N1x1NEVGNlxuICAgICAgdGhyZXNob2xkOiAxMDI0LCAvLyBcdTUzRUFcdTUzOEJcdTdGMjlcdTU5MjdcdTRFOEUgMUtCIFx1NzY4NFx1NjU4N1x1NEVGNlxuICAgICAgYWxnb3JpdGhtOiAnZ3ppcCcsIC8vIFx1NEY3Rlx1NzUyOCBnemlwIFx1N0I5N1x1NkNENVxuICAgICAgZXh0OiAnLmd6JywgLy8gXHU1MzhCXHU3RjI5XHU2NTg3XHU0RUY2XHU3Njg0XHU2MjY5XHU1QzU1XHU1NDBEXG4gICAgfSksXG4gICAgaW1wb3J0VG9DRE4oe1xuICAgICAgbW9kdWxlczogW1xuICAgICAgICB7XG4gICAgICAgICAgbmFtZTogJ2VjaGFydHMnLFxuICAgICAgICAgIHZhcjogJ2VjaGFydHMnLFxuICAgICAgICAgIHBhdGg6ICdodHRwczovL2Nkbi5ib290Y2RuLm5ldC9hamF4L2xpYnMvZWNoYXJ0cy81LjQuMi9lY2hhcnRzLm1pbi5qcycsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0pLFxuICAgIHZpc3VhbGl6ZXIoKSAvLyBcdTY1M0VcdTUyMzBcdTY3MDBcdTU0MEVcbiAgXSxcbiAgcmVzb2x2ZToge1xuICAgIGFsaWFzOiB7XG4gICAgICAnQCc6IGZpbGVVUkxUb1BhdGgobmV3IFVSTCgnLi9zcmMnLCBpbXBvcnQubWV0YS51cmwpKVxuICAgIH1cbiAgfSxcbiAgc2VydmVyOiB7XG4gICAgcHJveHk6IHtcbiAgICAgICcvYXBpJzoge1xuICAgICAgICB0YXJnZXQ6ICdodHRwOi8vbG9jYWxob3N0OjgwODAnLFxuICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9hcGkvLCAnJyksXG4gICAgICB9LFxuICAgIH1cbiAgfSxcbn0pXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXNTLFNBQVMsZUFBZSxXQUFXO0FBRXpVLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sU0FBUztBQUVoQixPQUFPLGdCQUFnQjtBQUN2QixPQUFPLGdCQUFnQjtBQUN2QixTQUFTLDJCQUEyQjtBQUNwQyxPQUFPLDJCQUEyQjtBQUNsQyxTQUFTLGtCQUFrQjtBQUMzQixPQUFPLGlCQUFpQjtBQVYrSixJQUFNLDJDQUEyQztBQWF4TyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTO0FBQUEsSUFDUCxJQUFJO0FBQUEsSUFDSixXQUFXO0FBQUEsTUFDVCxXQUFXLENBQUMsb0JBQW9CLENBQUM7QUFBQSxJQUNuQyxDQUFDO0FBQUEsSUFDRCxXQUFXO0FBQUEsTUFDVCxXQUFXLENBQUMsb0JBQW9CLENBQUM7QUFBQSxJQUNuQyxDQUFDO0FBQUEsSUFDRCxzQkFBc0I7QUFBQSxNQUNwQixRQUFRO0FBQUE7QUFBQSxNQUNSLFdBQVc7QUFBQTtBQUFBLE1BQ1gsV0FBVztBQUFBO0FBQUEsTUFDWCxLQUFLO0FBQUE7QUFBQSxJQUNQLENBQUM7QUFBQSxJQUNELFlBQVk7QUFBQSxNQUNWLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxNQUFNO0FBQUEsVUFDTixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsUUFDUjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFBQSxJQUNELFdBQVc7QUFBQTtBQUFBLEVBQ2I7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLEtBQUssY0FBYyxJQUFJLElBQUksU0FBUyx3Q0FBZSxDQUFDO0FBQUEsSUFDdEQ7QUFBQSxFQUNGO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxTQUFTLENBQUMsU0FBUyxLQUFLLFFBQVEsVUFBVSxFQUFFO0FBQUEsTUFDOUM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==

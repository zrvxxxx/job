import path from 'path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({ 
	plugins: [react()], 
	resolve: { 
		alias: { 
			'@': path.resolve(__dirname, './src'), 
		}
	},
	css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use "@/app/styles/_variables.scss" as v;
          @use "@/app/styles/_mixins.scss" as m;
          @use "@/app/styles/_media.scss" as media;
        `,
      },
    },
  },
});
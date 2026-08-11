import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({plugins:[react()],resolve:{alias:{'@headless/media-core':resolve(__dirname,'../../packages/media-core/src'),'@headless/media-react':resolve(__dirname,'../../packages/media-react/src'),'@headless/media-ui-react':resolve(__dirname,'../../packages/media-ui-react/src')}}});

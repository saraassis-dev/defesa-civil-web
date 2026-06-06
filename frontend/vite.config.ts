import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from 'fs';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    https: {
      key: fs.readFileSync('./certificado/key.pem'),
      cert: fs.readFileSync('./certificado/cert.pem'),
    },
  },

});

//C:\Users\Inteli\Documents\g05\frontend/certificado/cert.pem
//C:\Users\Inteli\Documents\g05\frontend\certificado\cert.pem

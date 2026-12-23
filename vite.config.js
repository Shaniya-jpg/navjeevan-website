
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'index.html'),
                neet: resolve(__dirname, 'about-neet.html'),
                rbse: resolve(__dirname, 'about-rbse.html'),
                kautilya: resolve(__dirname, 'about-kautilya.html'),
                cbse: resolve(__dirname, 'about-cbse.html'),
                defence: resolve(__dirname, 'about-defence.html'),
                college: resolve(__dirname, 'about-college.html'),
                news: resolve(__dirname, 'in-news.html'),
                feedback: resolve(__dirname, 'feedback.html'),
                admissions: resolve(__dirname, 'admissions.html'),
                recruitment: resolve(__dirname, 'recruitment.html')
            }
        }
    }
});

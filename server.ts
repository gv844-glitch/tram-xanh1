import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { generateGreenLivingAnswer } from './src/server/geminiService';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Server-side AI Chat Endpoint
app.post('/api/ai-chat', async (req, res) => {
  try {
    const { prompt, history, articleContext } = req.body || {};
    const result = await generateGreenLivingAnswer(
      prompt || 'Mẹo sống xanh đơn giản',
      history || [],
      articleContext || null
    );
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Có lỗi xảy ra' });
  }
});

// Serve static files or Vite dev middleware
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});

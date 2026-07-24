import { generateGreenLivingAnswer } from '../src/server/geminiService';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end('Method Not Allowed');
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  } else if (!body && req.on) {
    body = await new Promise((resolve) => {
      let data = '';
      req.on('data', (chunk: any) => {
        data += chunk;
      });
      req.on('end', () => {
        try {
          resolve(JSON.parse(data || '{}'));
        } catch {
          resolve({});
        }
      });
    });
  }

  try {
    const { prompt, history, articleContext } = body || {};
    const result = await generateGreenLivingAnswer(
      prompt || 'Mẹo sống xanh đơn giản',
      history || [],
      articleContext || null
    );
    if (res.status && typeof res.json === 'function') {
      return res.status(200).json(result);
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(result));
  } catch (err: any) {
    if (res.status && typeof res.json === 'function') {
      return res.status(500).json({ error: err?.message || 'Có lỗi xảy ra' });
    }
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: err?.message || 'Có lỗi xảy ra' }));
  }
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { url } = req.query || req.body;

  if (!url) {
    return res.status(400).json({ error: 'Missing video URL' });
  }

  // Add your video processing logic here
  res.status(200).json({
    status: 'received',
    url: url,
    timestamp: new Date().toISOString()

  });
}

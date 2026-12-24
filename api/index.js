const ytdl = require('ytdl-core');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type',
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const videoUrl = req.query.url;
    if (!videoUrl) {
      return res.status(400).json({error: 'Missing url parameter'});
    }

    const info = await ytdl.getInfo(videoUrl);
    const format = ytdl.chooseFormat(info.formats, {
      filter: 'audioandvideo',
      quality: 'highest',
    });

    res.status(200).json({
      status: 'received',
      streamUrl: format.url,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({error: error.message});
  }
};

const express = require('express');
const cors = require('cors');
const { AccessToken } = require('livekit-server-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const LIVEKIT_URL = process.env.LIVEKIT_URL;
const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;

app.get('/', (req, res) => {
  res.send('Etext / EE TV Token Tower is ON ✅');
});

app.post('/token', async (req, res) => {
  try {
    const { room, identity, name, isPublisher } = req.body;

    if (!room || !identity) {
      return res.status(400).json({ error: 'room and identity needed' });
    }

    const at = new AccessToken(API_KEY, API_SECRET, {
      identity: identity,
      name: name || identity,
      ttl: '24h',
    });

    at.addGrant({
      roomJoin: true,
      room: room,
      canPublish: isPublisher === true,
      canSubscribe: true,
      canPublishData: true,
    });

    const token = await at.toJwt();
    res.json({ token, url: LIVEKIT_URL });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: 'token failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Token tower running on ' + PORT));
// server.js — Google ID token verification endpoint
const express = require('express');
const { OAuth2Client } = require('google-auth-library');

const app = express();
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
if (!GOOGLE_CLIENT_ID) {
  console.warn('Warning: GOOGLE_CLIENT_ID is not set. Set it in your environment before calling /auth/google.');
}
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

app.use(express.json());

app.post('/auth/google', async (req, res) => {
  const token = req.body.token;
  if (!GOOGLE_CLIENT_ID) {
    return res.status(500).json({ success: false, error: 'Server is missing GOOGLE_CLIENT_ID configuration' });
  }

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    return res.status(200).json({ success: true, user: payload });
  } catch (error) {
    console.error('Error verifying token:', error);
    return res.status(400).json({ success: false, error: 'Invalid token' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

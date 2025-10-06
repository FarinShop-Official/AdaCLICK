export default async function handler(req, res) {
  const { token, playerid, amount } = req.query;

  if (token !== process.env.ADGEM_APP_TOKEN) {
    return res.status(403).json({ error: "Invalid token" });
  }

  console.log(`✅ Reward ${amount} dikirim ke user ${playerid}`);
  return res.status(200).json({ success: true });
}
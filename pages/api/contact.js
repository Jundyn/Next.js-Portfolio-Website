export default function handler(req, res) {
  if (req.method === 'POST') {
    console.log("Message:", req.body);
    return res.status(200).json({ success: true });
  }
}
import express from "express";
import fetch from "node-fetch";
import * as dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const prompt = req.body.prompt;

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt,
        size: "512x512"
      })
    });

    const data = await response.json();
    console.log(data);

    if (data.data && data.data[0].url) {
      res.json({ imageUrl: data.data[0].url });
    } else {
      res.status(500).json({ error: "Không tạo được ảnh" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi server" });
  }
});

app.listen(3000, () => console.log("✅ Server is running on port 3000"));

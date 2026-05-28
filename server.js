const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/review', async (req, res) => {
  try {
    const { code, language } = req.body;

    const response = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.ANTHROPIC_API_KEY}`,
        },
        body: JSON.stringify({
        model: 'nvidia/nemotron-3-super-120b-a12b:free',
          messages: [
            {
              role: 'user',
              content: `Review this ${language} code and give feedback on bugs, improvements, and best practices:\n\n${code}`
            }
          ]
        }),
      }
    );

    const data = await response.json();
    console.log("Response:", JSON.stringify(data));

    const review = data.choices[0].message.content;
    res.json({ review });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
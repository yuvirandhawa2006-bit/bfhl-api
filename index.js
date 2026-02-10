const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "yuvraj1603.be23@chitkarauniversity.edu.in"
  });
});

app.post("/bfhl", (req, res) => {
  const body = req.body;

  if (!body || body.fibonacci === undefined) {
    return res.status(400).json({
      is_success: false,
      official_email: "yuvraj1603.be23@chitkarauniversity.edu.in",
      error: "Invalid input"
    });
  }

  const n = body.fibonacci;
  let fib = [0, 1];

  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }

  res.status(200).json({
    is_success: true,
    official_email: "yuvraj1603.be23@chitkarauniversity.edu.in",
    data: fib.slice(0, n)
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

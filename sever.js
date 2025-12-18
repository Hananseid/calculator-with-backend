import express from "express";
import cors from "cors";
const app = express();
const PORT = 3000;
app.use(cors());

app.use(express.json());


app.post("/calculate", (req, res) => {
  const { num1, num2, operator } = req.body;
  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        return res.status(400).json({ error: "Cannot divide by zero" });
      }
      result = num1 / num2;
      break;
    default:
      return res.status(400).json({ error: "Invalid operator" });
  }

  res.json({ result });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
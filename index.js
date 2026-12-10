import express from "express";
import fs from "fs";

const app = express();

app.use(express.json());

const readExpenses = () => {
  const rawDataFromJson = fs.readFileSync("expenses.json", "utf-8");
  const expenses = JSON.parse(rawDataFromJson);
  return expenses;
};
const saveExpenses = (expenses) => {
  fs.writeFileSync("expenses.json", JSON.stringify(expenses, null, 2));
};
app.get("/", (req, res) => {
  res.send("«💰 Зардлын дэвтэр ажиллаж байна!");
});

app.get("/expenses", (req, res) => {
  const expenses = readExpenses();
  return res.json(expenses);
});

app.get("/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  const expenses = readExpenses();

  const found = expenses.find((expense) => {
    return expense.id === id;
  });
  if (!found) {
    return res.status(404).send("Зардлын тэмдэглэл олдсонгүй");
  } else {
    return res.json(found);
  }
});

app.put("/expenses/:id", (req, res) => {
  const expenses = readExpenses();
  const id = Number(req.params.id);
  const change = req.body;
  const remainingData = expenses.map((item) =>
    item.id === id ? { ...item, ...change } : item,
  );
  saveExpenses(remainingData);
  res.json(remainingData);
});

app.post("/expenses", (req, res) => {
  const newExpenseData = req.body;
  const expenses = readExpenses();
  const id = expenses[expenses.length - 1].id + 1;
  expenses.push({ id, ...newExpenseData });
  saveExpenses(expenses);

  return res.json(expenses);
});

app.delete("/expenses/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  const expenses = readExpenses();
  const remainings = expenses.filter((expense) => expense.id !== deleteId);

  saveExpenses(remainings);
  return res.json(remainings);
});

app.listen(4000, () => {
  console.log(` 💰 Server: http://localhost:4000`);
});

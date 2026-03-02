import express from "express";
import { calcCarValue } from "./services/carValue.service.js";

const app = express();
app.use(express.json());

app.post("/api/car-value", (req, res) => {
  try {
    const { model, year } = req.body;
    const carValue = calcCarValue({ model, year });
    return res.status(200).json({ car_value: carValue });
  } catch {
    return res.status(400).json({ error: "there is an error" });
  }
});

export default app;
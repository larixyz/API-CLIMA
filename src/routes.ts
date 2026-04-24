import { Router, Request, Response } from "express";
import axios from "axios";

const router = Router();

router.get("/weather", async (req: Request, res: Response) => {
  const city = req.query.city as string;

  if (!city) {
    return res.status(400).json({ error: "Digite uma cidade válida" });
  }

  try {
    const apiKey = process.env.API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`
    );

    const data = response.data;

    res.json({
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon
    });

  } catch (error) {
    res.status(404).json({ error: "Cidade não encontrada" });
  }
});

export default router;

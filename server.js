const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();  // <--- important

const app = express();
app.use(cors());

const API_KEY = process.env.WEATHER_API_KEY;

app.get("/weather", async (req, res) => {
  const city = req.query.city;

  try {
    const weatherURL = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;

    const response = await axios.get(weatherURL);
    const data = response.data;

    res.json({
      location: data.location.name,
      region: data.location.region,
      country: data.location.country,
      localtime: data.location.localtime,
      temperature: data.current.temp_c,
      wind: data.current.wind_kph,
      condition: data.current.condition.text,
      icon: data.current.condition.icon
    });

  } catch (error) {
    res.json({ error: "City not found or API error" });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));

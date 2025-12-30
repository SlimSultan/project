import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("express"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", { content: "Waiting for data..." });
});

app.post("/Joke", async (req, res) => {
  const name = req.body.name;
  try {
    const result = await axios.get(
      "https://v2.jokeapi.dev/joke/Any?type=single"
    );
    res.render("joke.ejs", {
      name: result.data.name,
      joke: result.data.joke,
    });
  } catch (error) {
    console.log(error.message);
    res.render("joke.ejs", {
      name,
      joke: "Oops - I couldn't get a joke right now. Try again!",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

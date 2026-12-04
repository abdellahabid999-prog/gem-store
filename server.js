
const express = require("express");
const cors = require("cors");
const { Client, GatewayIntentBits } = require("discord.js");

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const GUILD_ID = process.env.GUILD_ID;
const BOT_TOKEN = process.env.BOT_TOKEN;

client.once("ready", () => {
  console.log("GEM STORE BOT ONLINE");
});

client.login(BOT_TOKEN);

app.get("/", (req, res) => {
  res.send("GEM STORE SERVER ONLINE 💎");
});

app.get("/check/:userId", async (req, res) => {
  try {
    const member = await client.guilds.cache
      .get(GUILD_ID)
      ?.members.fetch(req.params.userId);

    res.json({ member: !!member });
  } catch {
    res.json({ member: false });
  }
});

app.listen(process.env.PORT || 3000);

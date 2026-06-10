import { REST, Routes } from "discord.js";

import { env } from "@/config/env";
import { commands } from "@/discord/commands";

const rest = new REST({ version: "10" }).setToken(env.DISCORD_TOKEN);
const route = Routes.applicationCommands(env.DISCORD_APP_ID);
const body = commands.map((command) => command.data.toJSON());

try {
  await rest.put(route, {
    body,
  });
  console.log("Registered successfully.");
} catch (error) {
  console.error("Failed to register: ", error);
}

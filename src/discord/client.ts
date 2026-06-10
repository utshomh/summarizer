import { Client, Events, GatewayIntentBits, MessageFlags } from "discord.js";

import { env } from "@/config/env";

import { commands } from "./commands";
import type { ChatInputCommand } from "./commands";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const commandMap: Map<string, ChatInputCommand> = new Map();
commands.map((command) => commandMap.set(command.data.name, command));

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commandMap.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: "Unknown command.",
      ephemeral: true,
    });
    return;
  } else {
    try {
      await command.execute(interaction);
    } catch (error) {
      console.error("Failed to execute command: ", error);

      const message = "Something went wrong while running this command.";

      if (interaction.deferred || interaction.replied) {
        await interaction.editReply(message);
        return;
      }

      await interaction.reply({
        content: message,
        flags: MessageFlags.Ephemeral,
      });
    }
  }
});

export async function start() {
  await client.login(env.DISCORD_TOKEN);
}

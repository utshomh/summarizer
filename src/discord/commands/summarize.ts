import { SlashCommandBuilder } from "discord.js";

import { env } from "@/config/env";
import { summarize } from "@/services/summarizer";

import type { ChatInputCommand } from "./types";

const summaryModes = ["short", "detailed"] as const;

type SummaryMode = (typeof summaryModes)[number];

function getSummaryMode(value: string | null): SummaryMode {
  return value && summaryModes.includes(value as SummaryMode)
    ? (value as SummaryMode)
    : "short";
}

export const summarizeCommand = {
  data: new SlashCommandBuilder()
    .setName("summarize")
    .setDescription("Summarize recent messages in this channel.")
    .addIntegerOption((option) =>
      option
        .setName("last")
        .setDescription("How many recent messages to summarize.")
        .setRequired(true)
        .setMinValue(env.MIN_SUMMARY_MESSAGE)
        .setMaxValue(env.MAX_SUMMARY_MESSAGE),
    )
    .addStringOption((option) =>
      option
        .setName("mode")
        .setDescription("Summary style.")
        .setRequired(false)
        .addChoices(
          { name: "Short", value: "short" },
          { name: "Detailed", value: "detailed" },
        ),
    )
    .addBooleanOption((option) =>
      option.setName("public").setDescription("Shows summary in public chat."),
    ),
  execute: async (interaction) => {
    const last = interaction.options.getInteger("last", true);
    const mode = getSummaryMode(interaction.options.getString("mode", false));
    const isPublic = interaction.options.getBoolean("public", false) ?? false;

    try {
      await interaction.deferReply({ ephemeral: !isPublic });

      await interaction.editReply(
        `Summarizing ${last} messages in ${mode} mode...`,
      );

      const summary = await summarize([]);

      await interaction.editReply(summary);
    } catch (error) {
      console.error("Failed to summarize: ", error);

      const message = "Failed to summarize this channel.";

      if (interaction.deferred || interaction.replied) {
        await interaction.editReply(message);
      } else {
        await interaction.reply({ content: message, ephemeral: !isPublic });
      }
    }
  },
} satisfies ChatInputCommand;

import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  SlashCommandSubcommandBuilder,
  type SlashCommandOptionsOnlyBuilder,
} from "discord.js";

import { summarizeCommand } from "./summarize";

export const commands = [summarizeCommand];

export type ChatInputCommand = {
  data:
    | SlashCommandBuilder
    | SlashCommandOptionsOnlyBuilder
    | SlashCommandSubcommandBuilder;
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
};

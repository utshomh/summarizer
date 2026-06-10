import type { ChatInputCommandInteraction, Message } from "discord.js";

export type CollectedMessage = {
  author: { id: string; name: string };
  content: string;
  createdAtIso: string;
};

export async function collectRecentMessages(
  interaction: ChatInputCommandInteraction,
  limit: number,
): Promise<CollectedMessage[]> {
  const channel =
    interaction.channel ??
    (await interaction.client.channels.fetch(interaction.channelId));

  if (!channel || !channel.isTextBased()) {
    throw new Error("This command must be used in a text-based channel.");
  }

  if (!("messages" in channel)) {
    throw new Error("This channel does not support message history fetching.");
  }

  const fetchedMessages = await channel.messages.fetch({ limit });

  return [...fetchedMessages.values()]
    .sort((a, b) => a.createdTimestamp - b.createdTimestamp)
    .filter(shouldIncludeMessage)
    .map((message) => ({
      author: {
        id: message.author.id,
        name: message.author.username,
      },
      content: message.content.trim(),
      createdAtIso: message.createdAt.toISOString(),
    }));
}

function shouldIncludeMessage(message: Message): boolean {
  if (message.author.bot) return false;
  if (!message.content.trim()) return false;

  return true;
}

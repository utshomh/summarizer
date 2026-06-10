import type { SummaryMode } from "@/discord/commands/summarize";
import type { CollectedMessage } from "@/discord/utils/collectMessage";

export async function summarize(
  messages: CollectedMessage[],
  mode: SummaryMode,
): Promise<string> {
  const processedMessages = messages
    .map(
      (message) =>
        `[${message.createdAtIso}] ${message.author.name}: ${message.content}`,
    )
    .join("\n");

  return processedMessages;
}

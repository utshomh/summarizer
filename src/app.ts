import { start } from "@/discord/client";

try {
  await start();
} catch (error) {
  console.error("Failed to start discord client: ", error);
}

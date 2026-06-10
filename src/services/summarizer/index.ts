import { sleep } from "bun";

export async function summarize(messages: string[]): Promise<string> {
  await sleep(2500);
  return "WIP"
}

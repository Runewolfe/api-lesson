import assert from "node:assert";
import "npm:dotenv/config";

export const SPOTIFY_API_URL = Deno.env.get("SPOTIFY_API_URL") || "";

export default async function router(event: Request): Promise<Response> {
  assert.ok(SPOTIFY_API_URL, "Environment variables are not truthy");

  return new Response();
}

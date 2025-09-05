import assert from "node:assert";
import "npm:dotenv/config";
import Spotify from "../modules/spotifyPlaylist/spotify.mts";

export const SPOTIFY_API_URL = Deno.env.get("SPOTIFY_API_URL") || "";
export const SPOTIFY_CLIENT_ID = Deno.env.get("SPOTIFY_CLIENT_ID") || "";
export const SPOTIFY_CLIENT_SECRET = Deno.env.get("SPOTIFY_CLIENT_SECRET") ||
  "";

export default async function router(event: Request): Promise<Response> {
  assert.ok(SPOTIFY_API_URL, "Environment variables are not truthy");
  const spotify = new Spotify({
    url: SPOTIFY_API_URL,
    clientId: SPOTIFY_CLIENT_ID,
    clientSecret: SPOTIFY_CLIENT_SECRET,
  });
  const { response, err } = await spotify.getPlaylist();
  return new Response();
}

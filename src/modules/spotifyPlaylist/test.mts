import assert from "node:assert";
import Spotify from "./spotify.mts";
import "npm:dotenv/config";

const SPOTIFY_CLIENT_ID = Deno.env.get("SPOTIFY_CLIENT_ID") || "";
const SPOTIFY_CLIENT_SECRET = Deno.env.get("SPOTIFY_CLIENT_SECRET") || "";
const SPOTIFY_API_URL = Deno.env.get("SPOTIFY_API_URL") || "";

Deno.test("SPOTIFY", async (t) => {
  await t.step("should pull access token", async () => {
    assert.ok(
      SPOTIFY_API_URL && SPOTIFY_CLIENT_ID && SPOTIFY_CLIENT_SECRET,
      "Credentials Missing",
    );

    const spotify = new Spotify(SPOTIFY_API_URL);

    const { response, err } = await spotify.getAccessToken(
      SPOTIFY_CLIENT_ID,
      SPOTIFY_CLIENT_SECRET,
    );
    assert.ok(!err, err);
    assert.ok(response);
    console.log(response);
  });
});

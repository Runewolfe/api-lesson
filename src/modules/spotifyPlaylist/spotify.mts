import assert from "node:assert";
import { GetAccessTokenOutput, SpotifyErrorOutput } from "./structs.mts";
import path from "node:path";

export interface SpotifyResponse<T> {
  response: T | undefined;
  err: Error | undefined;
}

export default class Spotify {
  private url: string;
  private access_token: string;
  private expiration: number;
  private clientId: string;
  private clientSecret: string;

  constructor({
    url,
    clientId,
    clientSecret,
  }: {
    url: string;
    clientId: string;
    clientSecret: string;
  }) {
    assert.ok(
      url && clientId && clientSecret,
      "input arguements were not truthy",
    );
    this.url = url;
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.access_token = "";
    this.expiration = 0;
  }

  public getArtist() {
    this.access_token;
  }

  public async getAccessToken(
    clientId: string,
    clientSecret: string,
  ): Promise<SpotifyResponse<GetAccessTokenOutput>> {
    const payload: SpotifyResponse<GetAccessTokenOutput> = {
      response: undefined,
      err: undefined,
    };
    const params = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: clientSecret,
    }).toString();

    const url = path.join(this.url, "token") + "?" + params;

    const options: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json",
      },
    };

    let request;
    try {
      request = await fetch(url, options);
    } catch (err) {
      const e = err as Error;
      payload.err = e;
      return payload;
    }

    let body;
    try {
      body = await request.json();
    } catch (err) {
      const e = err as Error;
      payload.err = e;
      return payload;
    }

    if ("error" in body) {
      const error = new Error();
      error.name = "Spotify Error";
      error.message = "Recieved an error message";
      error.cause = body;
      payload.err = error;
      return payload;
    }

    if (!isValidAccessTokenResponse(body)) {
      const error = new Error();
      error.name = "Spotify";
      error.message = "Body is not in expected format";
      error.cause = body;
      payload.err = error;
      return payload;
    }

    const { expires_in } = body as GetAccessTokenOutput;
    this.expiration = Date.now() + expires_in;

    payload.response = body;
    return payload;
  }

  public async getPlaylist(id: string): Promise<SpotifyResponse> {
    const payload: SpotifyResponse = { response: undefined, err: undefined };
    console.log("Pretending");
    return payload;
  }
}

function isValidAccessTokenResponse(body: any): boolean {
  if (
    ("access_token" in body) &&
    ("token_type" in body) &&
    ("expires_in" in body)
  ) return true;
  return false;
}

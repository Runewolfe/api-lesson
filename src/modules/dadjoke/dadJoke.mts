// **Create the actual API Call here**

// creating type classes for use later
export interface DadJokeResponse {
  response: DadJokeOutput | undefined;
  err: Error | undefined;
}

export interface DadJokeOutput {
  id: string;
  joke: string;
  status: number;
}

// Creating the fetch request
export default class DadJoke {
  const payload: DadJokeResponse = {response: undefined, err: undefined };
  public static async get(): Promise<DadJokeResponse> {
    const payload: DadJokeResponse = { response: undefined, err: undefined };

    const url = "https://www.icanhazdadjoke.com";
    const options: RequestInit = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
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

    let response;
    try {
      response = await request.json();
    } catch (err) {
      const e = err as Error;
      payload.err = e;
      return payload;
    }

    payload.response = response;
    return payload;
  }
  
  public static validate(input: DadJokeOutput) {
    if (
      !input.id || !input.joke || input.joke.length > 0 || input.status !== 200
    ) {
      const error = new DadJokeError({
        name: "Dad Joke Error",
        message: "didnt pass validation",
      });
      payload.err = error;
      return payload;
    }
    return payload;
  }
}

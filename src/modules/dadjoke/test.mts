import DadJoke, { DadJokeOutput } from "./dadJoke.mts";
import assert from "node:assert";

Deno.test("DadJoke", async (t) => {
  await t.step("Should err on empty input to validater", async () => {
    const input = {} as DadJokeOutput;

    const { err } = DadJoke.validate(input);
    assert.ok(err, "Didnt throw an error when it was supposed to");
  });
});

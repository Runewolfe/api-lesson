// Hosts the buisness logic here
import DadJoke from "../dadjoke/dadJoke.mts";

export default async function router(event: Request): Promise<Response> {
  // call the dadjoke api

  const { response, err } = await DadJoke.get();
  if (err) {
    console.error(err);
    return new Response();
  }

  const { err: valErr } = DadJoke.validate(response);
  if (valErr) {
    //handle the errors
  }
  const body = JSON.stringify(response);
  return new Response(body);
}

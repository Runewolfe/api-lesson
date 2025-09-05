import router from "./oldrouter.mts";


Deno.test("ROUTER", async (t) => {
    const url = "https://www.test.com"
        const options: RequestInit = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        };

    const event: Request = new Request(url, options);
    const response = await router(event);

    console.log(await response.json());
});
# Micah's Changes

- **Enviroment Variables**: Since it's best practice to make sure your code is reproducable, make sure any custom environment variable keys are declared in a .env.example file, and that they coorelate with what you'd actually put in a .env file.

```
SPOTIFY_CLIENT_ID=""
SPOTIFY_CLIENT_SECRET=""
SPOTIFY_API_URL=""
```

- **Directory Restructuring**: To stay in line with what other programmers do, we moved the router/ directory to /src/router, and index.mts to src/index.mts

# wichtler-frontend

React 19 + Vite + TanStack Router/Query + Tailwind v4. Implements the Claude Design hand-off
"Wichtler" (candlelight and knit look, light and dark).

```sh
bun install
bun dev            # proxies /api to the backend on :8080
bun run test       # needs Node >= 22 on PATH (jsdom), e.g. /opt/homebrew/opt/node@26/bin
bun run typecheck && bun run lint
bun gen:api        # regenerate the Orval client from a running backend
```

Routes: `/` code entry, `/j/<code>` join, `/j/<code>/anmelden` login, `/passwort` forced new
password, `/runde/<id>` member home (waiting, envelope reveal, assignment), `/admin/...` organiser.

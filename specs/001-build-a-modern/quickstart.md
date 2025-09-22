# Quickstart: Tesla Dashboard (MVP)

Prerequisites: Node.js (16+), npm or yarn.

1. Install dependencies

```bash
npm install
```

2. Run dev server (Next.js dev)

```bash
npm run dev
```

3. Build for production (SSG)

```bash
npm run build
npm run start
```

4. Connect Tesla account
- Follow the in-app "Connect Tesla" flow. For MVP, the app uses an OAuth redirect handled by a serverless redirect endpoint. If OAuth is unavailable, use the manual token input fallback.

5. Verify telemetry
- After connecting, open the dashboard and ensure vehicle list and telemetry load; verify `last update` timestamps and offline states are shown when applicable.

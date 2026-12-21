// Pure helpers shared by the UI and its tests: no browser or Vite globals in here.

/** The command an outside agent runs. `origin` is the address the user has open, so it works on any host. */
export const agentCurl = (origin: string, key = "$AGENT_KEY") =>
  `curl -X POST ${origin}/api/tool-calls \\\n  -H "authorization: Bearer ${key}" \\\n  -d '{"agent":"MyAgent","tool":"delete_path","args":{"path":"Downloads"}}'`;

/** The call the operator picked, or undefined once it has left the queue. Never falls back to another call. */
export const selectedCall = <T extends { id: number }>(queue: T[], id: number | null): T | undefined => queue.find((call) => call.id === id);

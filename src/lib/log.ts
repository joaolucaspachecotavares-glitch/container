/**
 * Logger estruturado: uma linha JSON por evento. Na Vercel aparece em
 * Project -> Logs, filtravel por `event` e `level`.
 * Nunca registre dados pessoais (nome, telefone, e-mail) nos logs.
 */

type Level = "info" | "warn" | "error";
type Fields = Record<string, unknown>;

function write(level: Level, event: string, fields?: Fields) {
  const line = JSON.stringify({ level, event, time: new Date().toISOString(), ...fields });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

function describeError(error: unknown): Fields {
  if (error instanceof Error) {
    return { error: error.message, stack: error.stack?.split("\n").slice(0, 5).join("\n") };
  }
  return { error: String(error) };
}

export const log = {
  info: (event: string, fields?: Fields) => write("info", event, fields),
  warn: (event: string, fields?: Fields) => write("warn", event, fields),
  error: (event: string, error: unknown, fields?: Fields) =>
    write("error", event, { ...fields, ...describeError(error) }),
};

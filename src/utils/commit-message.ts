/** Remove a code fence only when it wraps the entire response. */
export function normalizeCommitMessage(message: string): string {
  const trimmed = message.trim();
  const lines = trimmed.split(/\r?\n/);
  const opening = /^(`{3,})[^`]*$/.exec(lines[0]);
  if (!opening || lines.length < 2) {
    return trimmed;
  }

  const closing = new RegExp(`^[ \\t]*\u0060{${opening[1].length},}[ \\t]*$`);
  const closingIndex = lines.findIndex((line, index) => index > 0 && closing.test(line));
  if (closingIndex !== lines.length - 1) {
    return trimmed;
  }

  return lines
    .slice(1, -1)
    .join(trimmed.includes('\r\n') ? '\r\n' : '\n')
    .trim();
}

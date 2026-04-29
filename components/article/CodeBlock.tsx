export function CodeBlock({
  language,
  filename,
  code,
}: {
  language?: string
  filename?: string
  code: string
}) {
  return (
    <figure className="my-8 overflow-hidden border border-border-default bg-bg-inset font-mono text-sm">
      {(filename || language) && (
        <figcaption className="flex items-center justify-between border-b border-border-default px-4 py-1.5 text-xs text-fg-muted">
          <span>{filename ?? language}</span>
          {language && filename && <span className="opacity-60">{language}</span>}
        </figcaption>
      )}
      <pre className="overflow-x-auto px-4 py-4 text-fg-primary leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  )
}


function getType(value) {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  return typeof value
}

function Token({ value }) {
  const type = getType(value)

  if (type === 'string') {
    return <span className="text-post-text">"{value}"</span>
  }

  if (type === 'number') {
    return <span className="text-num-text">{value}</span>
  }

  if (type === 'boolean') {
    return <span className="text-plum-text">{String(value)}</span>
  }

  if (type === 'null') {
    return <span className="text-muted">null</span>
  }

  return <span>{String(value)}</span>
}

function JsonNode({ value, depth = 0 }) {
  const type = getType(value)

  if (type !== 'object' && type !== 'array') {
    return <Token value={value} />
  }

  const entries = type === 'array'
    ? value.map((item, index) => [index, item])
    : Object.entries(value)

  const opening = type === 'array' ? '[' : '{'
  const closing = type === 'array' ? ']' : '}'

  if (entries.length === 0) {
    return <span className="text-muted">{opening}{closing}</span>
  }

  return (
    <>
      <span className="text-muted">{opening}</span>

      <div className="ml-5 border-l border-line/70 pl-3">
        {entries.map(([key, item], index) => (
          <div key={key} className="min-w-0">
            {type === 'object' && (
              <>
                <span className="text-get-text">"{key}"</span>
                <span className="text-muted">: </span>
              </>
            )}

            <JsonNode value={item} depth={depth + 1} />

            {index < entries.length - 1 && (
              <span className="text-muted">,</span>
            )}
          </div>
        ))}
      </div>

      <span className="text-muted">{closing}</span>
    </>
  )
}

export default function JsonView({ data, delay = 0 }) {
  const lines = JSON.stringify(data, null, 2).split('\n')

  return (
    <div
      className="min-w-0 font-mono text-[11px] leading-[2] sm:text-xs"
      style={{ animationDelay: `${delay}ms` }}
      aria-label="JSON response"
    >
      {lines.map((line, index) => {
        let parsedLine

        try {
          parsedLine = JSON.parse(line)
        } catch {
          parsedLine = null
        }

        return (
          <div
            key={index}
            className="stream flex min-w-0 gap-4"
            style={{
              animationDelay: `${delay + index * 25}ms`,
            }}
          >
            <span
              className="w-5 shrink-0 select-none text-right text-muted/40"
              aria-hidden="true"
            >
              {index + 1}
            </span>

            <span className="min-w-0 whitespace-pre text-ink">
              {line.trim() === ''
                ? '\u00A0'
                : renderLine(line, parsedLine)}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function renderLine(line) {
  const trimmed = line.trim()
  const indent = line.match(/^\s*/)?.[0] ?? ''

  // Opening and closing brackets
  if (/^[{[]/.test(trimmed) || /^[}\]],?$/.test(trimmed)) {
    return (
      <>
        {indent}
        <span className="text-muted">{trimmed}</span>
      </>
    )
  }

  // Property with a value
  const propertyMatch = trimmed.match(/^"([^"]+)"\s*:\s*(.*?)(,?)$/)

  if (propertyMatch) {
    const [, key, rawValue, comma] = propertyMatch

    return (
      <>
        {indent}
        <span className="text-get-text">"{key}"</span>
        <span className="text-muted">: </span>
        {renderValue(rawValue)}
        <span className="text-muted">{comma}</span>
      </>
    )
  }

  // Array values
  const arrayMatch = trimmed.match(/^(.*?)(,?)$/)

  if (arrayMatch) {
    const [, rawValue, comma] = arrayMatch

    return (
      <>
        {indent}
        {renderValue(rawValue)}
        <span className="text-muted">{comma}</span>
      </>
    )
  }

  return <>{line}</>
}

function renderValue(value) {
  const trimmed = value.trim()

  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return <span className="text-post-text">{trimmed}</span>
  }

  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return <span className="text-num-text">{trimmed}</span>
  }

  if (trimmed === 'true' || trimmed === 'false') {
    return <span className="text-plum-text">{trimmed}</span>
  }

  if (trimmed === 'null') {
    return <span className="text-muted">{trimmed}</span>
  }

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return <span className="text-muted">{trimmed}</span>
  }

  return <span className="text-ink">{trimmed}</span>
}

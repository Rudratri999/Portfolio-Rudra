
export default function Tags({ items = [] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center rounded-md border border-line bg-tint/60 px-2.5 py-1.5 font-mono text-[11px] text-ink/80 transition-all duration-200 hover:border-get/50 hover:bg-get/5 hover:text-get-text"
        >
          <span
            className="mr-2 h-1.5 w-1.5 rounded-full bg-get/60"
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

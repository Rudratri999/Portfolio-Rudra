
export default function MethodBadge({ method = 'GET', size = 'md' }) {
  const isPost = method === 'POST'

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-[11px]',
  }

  return (
    <span
      className={`inline-flex items-center rounded-md border font-mono font-medium tracking-wide transition-transform duration-200 hover:scale-[1.04] ${
        sizes[size] || sizes.md
      } ${
        isPost
          ? 'border-post/25 bg-post/10 text-post-text'
          : 'border-get/25 bg-tint text-get-text'
      }`}
    >
      {method}
    </span>
  )
}

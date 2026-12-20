import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Play } from 'lucide-react'
import { useNavigate } from 'react-router'

export default function CodeBlock({ code, output, runnable = true }: { code: string; output?: string; runnable?: boolean }) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigate = useNavigate()

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }, [])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      timeoutRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  function tryCode() {
    navigate('/practice', { state: { code } })
  }

  return (
    <div className="code-example">
      <div className="code-toolbar">
        <span>PYTHON</span>
        <div>
          <button onClick={copyCode} aria-label="Copy code">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          {runnable && <button onClick={tryCode}><Play size={15} /> Try this code</button>}
        </div>
      </div>
      <pre tabIndex={0} aria-label="Python code example"><code>{code}</code></pre>
      {output && (
        <div className="example-output">
          <span>EXAMPLE RESULT</span>
          <pre>{output}</pre>
        </div>
      )}
    </div>
  )
}

import { X } from 'lucide-react'


export default function ActiveFilters({ chips, onRemove }) {
  if (chips.length === 0) return null
  return (
    <ul aria-label="Active filters" className="mb-4 flex flex-wrap gap-2">
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            onClick={() => onRemove(chip.key)}
            aria-label={`Remove filter: ${chip.label}`}
            className="flex items-center gap-1.5 rounded-full bg-butter px-3 py-1.5 text-sm font-semibold text-cocoa hover:bg-rose"
          >
            {chip.label}
            <X aria-hidden="true" size={14} />
          </button>
        </li>
      ))}
    </ul>
  )
}

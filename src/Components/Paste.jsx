import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { removePaste } from "../redux/pasteSlice"
import toast from "react-hot-toast"

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleEdit(paste) { navigate(`/?pasteId=${paste._id}`) }
  function handleView(paste) { navigate(`/pastes/${paste._id}`) }
  function handleDelete(paste) { dispatch(removePaste(paste)) }

  async function handleCopy(paste) {
    try {
      await navigator.clipboard.writeText(paste.content)
      toast.success("Copied to clipboard!")
    } catch { toast.error("Failed to copy.") }
  }

  async function handleShare(paste) {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/pastes/${paste._id}`)
      toast.success("Link copied to clipboard!")
    } catch { toast.error("Failed to copy link.") }
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr)
    const diff = Date.now() - d.getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return "Just now"
    if (mins < 60) return `${mins}m ago`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}h ago`
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  const borderColors = [
    "border-l-purple-400",
    "border-l-pink-400",
    "border-l-blue-400",
    "border-l-green-400",
    "border-l-orange-400",
    "border-l-cyan-400",
  ]

  const accentDots = ["bg-purple-400", "bg-pink-400", "bg-blue-400", "bg-green-400", "bg-orange-400", "bg-cyan-400"]

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">📂 My Pastes</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">All your saved snippets at one place</p>
      </div>

      <div className="relative max-w-xl mx-auto mb-10">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
        <input
          type="search"
          placeholder="Search pastes by title..."
          className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#2a273a] border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 focus:border-transparent shadow-sm transition-all duration-200 dark:text-white dark:placeholder-gray-400"
          style={{ background: "var(--input-bg)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredPastes.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-7xl mb-6">📭</div>
          <p className="text-2xl font-semibold text-gray-400 dark:text-gray-500">No pastes found</p>
          <p className="text-gray-400 dark:text-gray-500 mt-2">
            {searchTerm ? "Try a different search term" : 'Create one from the "New Paste" page!'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPastes.map((paste, index) => {
            const colorIdx = index % borderColors.length
            return (
              <div
                key={paste._id}
                className="group rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col relative overflow-hidden"
                style={{
                  background: "var(--card-bg)",
                  borderColor: "var(--card-border)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div className={`absolute top-0 left-0 w-1.5 h-full ${borderColors[colorIdx]} rounded-l-2xl`}
                  style={{ backgroundColor: ["#a78bfa", "#f472b6", "#60a5fa", "#34d399", "#fb923c", "#22d3ee"][colorIdx] }}
                />

                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${accentDots[colorIdx]}`}
                      style={{ backgroundColor: ["#a78bfa", "#f472b6", "#60a5fa", "#34d399", "#fb923c", "#22d3ee"][colorIdx] }}
                    />
                    <h2 className="text-lg font-bold truncate text-gray-800 dark:text-white">
                      {paste.title}
                    </h2>
                  </div>
                  <span className="text-xs shrink-0 ml-2" style={{ color: "var(--text-muted)" }}>
                    {formatDate(paste.createdAt)}
                  </span>
                </div>

                <div
                  className="mb-4 line-clamp-4 whitespace-pre-wrap font-mono text-sm border rounded-lg p-3 leading-relaxed flex-1"
                  style={{
                    background: "var(--input-bg)",
                    borderColor: "var(--card-border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {paste.content}
                </div>

                <div className="grid grid-cols-5 gap-1.5 pt-4 border-t" style={{ borderColor: "var(--card-border)" }}>
                  <button onClick={() => handleEdit(paste)}
                    className="flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-150 cursor-pointer text-xs font-medium">
                    <span className="text-base">✏️</span> Edit
                  </button>
                  <button onClick={() => handleView(paste)}
                    className="flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors duration-150 cursor-pointer text-xs font-medium">
                    <span className="text-base">👁️</span> View
                  </button>
                  <button onClick={() => handleDelete(paste)}
                    className="flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-150 cursor-pointer text-xs font-medium">
                    <span className="text-base">🗑️</span> Delete
                  </button>
                  <button onClick={() => handleCopy(paste)}
                    className="flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-150 cursor-pointer text-xs font-medium">
                    <span className="text-base">📋</span> Copy
                  </button>
                  <button onClick={() => handleShare(paste)}
                    className="flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors duration-150 cursor-pointer text-xs font-medium">
                    <span className="text-base">🔗</span> Share
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Paste

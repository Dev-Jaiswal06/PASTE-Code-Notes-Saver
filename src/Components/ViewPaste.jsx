import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import toast from "react-hot-toast"

const ViewPaste = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const paste = useSelector((state) =>
    state.paste.pastes.find((p) => p._id === id)
  )

  async function handleCopy() {
    if (!paste) return
    try {
      await navigator.clipboard.writeText(paste.content)
      toast.success("Content copied to clipboard!")
    } catch {
      toast.error("Failed to copy.")
    }
  }

  if (!paste) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="text-7xl mb-6">🔍</div>
        <p className="text-2xl font-semibold text-gray-400 dark:text-gray-500">Paste not found</p>
        <p className="text-gray-400 dark:text-gray-500 mt-2">This paste may have been deleted</p>
        <button
          onClick={() => navigate("/pastes")}
          className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer"
        >
          ← Back to Pastes
        </button>
      </div>
    )
  }

  const formattedDate = new Date(paste.createdAt).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate("/pastes")}
        className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-semibold mb-6 transition-colors duration-200 cursor-pointer"
      >
        ← Back to Pastes
      </button>

      <div
        className="rounded-2xl shadow-lg border p-8"
        style={{
          background: "var(--card-bg)",
          borderColor: "var(--card-border)",
          boxShadow: "0 10px 30px -5px rgba(139, 92, 246, 0.1)",
        }}
      >
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-extrabold break-words"
              style={{ color: "var(--text-primary)" }}>
              {paste.title}
            </h1>
            <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
              Created {formattedDate}
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
            Snippet
          </span>
        </div>

        <div
          className="border rounded-xl p-5 overflow-x-auto mb-8"
          style={{
            background: "var(--input-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          <pre
            className="text-sm whitespace-pre-wrap font-mono leading-relaxed"
            style={{ color: "var(--text-primary)" }}
          >
            {paste.content}
          </pre>
        </div>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:from-purple-700 hover:via-pink-600 hover:to-orange-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer"
          >
            📋 Copy Content
          </button>
          <button
            onClick={() => navigate(`/?pasteId=${paste._id}`)}
            className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold py-3 px-6 rounded-xl transition-all duration-200 cursor-pointer"
          >
            ✏️ Edit Paste
          </button>
          <button
            onClick={() => navigate("/pastes")}
            className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800/30 hover:bg-gray-100 dark:hover:bg-gray-800/50 font-semibold py-3 px-6 rounded-xl transition-all duration-200 cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
          >
            ← All Pastes
          </button>
        </div>
      </div>

      <p className="mt-6 text-center text-xs" style={{ color: "var(--text-muted)" }}>
        Paste ID: {paste._id}
      </p>
    </div>
  )
}

export default ViewPaste

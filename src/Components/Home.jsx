import { useState, useEffect } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { addPaste, updatePaste } from "../redux/pasteSlice"

const Home = () => {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [searchParams, setSearchParams] = useSearchParams()
  const pasteId = searchParams.get("pasteId")

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const allPastes = useSelector((state) => state.paste.pastes)

  useEffect(() => {
    if (pasteId) {
      const pasteToEdit = allPastes.find((p) => p._id === pasteId)
      if (pasteToEdit) {
        setTitle(pasteToEdit.title)
        setContent(pasteToEdit.content)
      }
    }
  }, [pasteId])

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      alert("Please fill in both title and content.")
      return
    }
    const newPaste = {
      title: title.trim(),
      content: content.trim(),
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    }
    if (pasteId) {
      dispatch(updatePaste(newPaste))
    } else {
      dispatch(addPaste(newPaste))
    }
    setTitle("")
    setContent("")
    setSearchParams({})
    navigate("/pastes")
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
          {pasteId ? "✏️ Edit Paste" : "📝 Create New Paste"}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          {pasteId
            ? "Update your paste below"
            : "Save code snippets, notes, or anything important"}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl shadow-lg border p-8 space-y-6"
        style={{
          background: "var(--card-bg)",
          borderColor: "var(--card-border)",
          boxShadow: "0 10px 30px -5px rgba(139, 92, 246, 0.1), 0 5px 15px -5px rgba(0, 0, 0, 0.05)",
        }}
      >
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
            Title
          </label>
          <input
            type="text"
            placeholder="Enter a descriptive title..."
            className="w-full p-3.5 text-lg border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            style={{
              background: "var(--input-bg)",
              borderColor: "var(--card-border)",
              color: "var(--text-primary)",
            }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
            Content
          </label>
          <textarea
            placeholder="Paste your code, notes, or text here..."
            className="w-full p-4 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-y min-h-[320px] font-mono leading-relaxed"
            style={{
              background: "var(--input-bg)",
              borderColor: "var(--card-border)",
              color: "var(--text-primary)",
            }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={15}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:from-purple-700 hover:via-pink-600 hover:to-orange-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-purple-300 dark:hover:shadow-purple-900/40 active:scale-[0.98] cursor-pointer"
        >
          {pasteId ? "✏️ Update Paste" : "📌 Create Paste"}
        </button>
      </form>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center text-xs" style={{ color: "var(--text-muted)" }}>
        <div className="p-3 rounded-xl border" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
          💜 <span className="block mt-1 font-medium">Quick Save</span>
        </div>
        <div className="p-3 rounded-xl border" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
          📋 <span className="block mt-1 font-medium">Copy Ready</span>
        </div>
        <div className="p-3 rounded-xl border" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
          🔗 <span className="block mt-1 font-medium">Shareable</span>
        </div>
      </div>
    </div>
  )
}

export default Home

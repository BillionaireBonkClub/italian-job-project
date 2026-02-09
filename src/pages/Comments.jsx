import { useState, useEffect } from 'react'
import './Comments.css'

function Comments() {
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('heist-comments')
    return saved ? JSON.parse(saved) : []
  })
  const [username, setUsername] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    localStorage.setItem('heist-comments', JSON.stringify(comments))
  }, [comments])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim() || !content.trim()) return

    const newComment = {
      id: Date.now(),
      username: username.trim(),
      content: content.trim(),
      created_at: new Date().toISOString(),
    }

    setComments([newComment, ...comments])
    setContent('')
  }

  return (
    <div className="comments-page">
      <h1 className="comments-title">The Crew</h1>

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your alias..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="comment-input"
          maxLength={30}
        />
        <textarea
          placeholder="Drop a message..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="comment-textarea"
          maxLength={500}
          rows={3}
        />
        <button type="submit" className="comment-submit">Post</button>
      </form>

      <div className="comments-feed">
        {comments.length === 0 && (
          <p className="no-comments">No messages yet. Be the first to join the crew.</p>
        )}
        {comments.map((comment) => (
          <div key={comment.id} className="comment-card">
            <div className="comment-header">
              <span className="comment-username">{comment.username}</span>
              <span className="comment-time">
                {new Date(comment.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="comment-content">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Comments

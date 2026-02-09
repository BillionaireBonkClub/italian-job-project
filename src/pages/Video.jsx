import './Video.css'

function Video() {
  return (
    <div className="video-page">
      <h1 className="video-title">The Heist</h1>
      <div className="video-container">
        <iframe
          src="https://www.youtube.com/embed/SgJ7oWHvda0"
          title="The Italian Job"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}

export default Video

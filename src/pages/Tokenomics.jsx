import './Tokenomics.css'

function Tokenomics() {
  return (
    <div className="tokenomics-page">
      <h1 className="tokenomics-title">Tokenomics</h1>
      <div className="chart-container">
        <iframe
          src="https://dexscreener.com/solana/DjQBUsN7DCaK9dMfBBy93wLf5BRz4hJWscW5CVzX5Q4a?embed=1&theme=dark"
          title="DexScreener Chart"
        />
      </div>
    </div>
  )
}

export default Tokenomics

export default function DeskScene() {
  const handleTilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty('--ry', `${x * 14}deg`)
    event.currentTarget.style.setProperty('--rx', `${-y * 10}deg`)
  }

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--ry', '0deg')
    event.currentTarget.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="desk-scene" aria-hidden="true" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
      <div className="desk-3d">
        <span className="chip chip-python">Python</span>
        <span className="chip chip-react">React</span>
        <span className="chip chip-ml">ML</span>
        <div className="monitor">
          <div className="screen">
            <div className="screen-bar">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <p className="code-line code-purple">model.fit(X, y)</p>
            <div className="code-bar bar-wide"></div>
            <div className="code-bar bar-medium"></div>
            <p className="code-line code-blue">predictions = model.predict(X_test)</p>
            <div className="code-bar bar-short"></div>
            <p className="code-line code-green">ROC-AUC: 0.692<span className="cursor"></span></p>
          </div>
          <div className="monitor-stand"></div>
        </div>
        <div className="plant">
          <span className="leaf leaf-1"></span>
          <span className="leaf leaf-2"></span>
          <span className="leaf leaf-3"></span>
          <div className="pot"></div>
        </div>
        <div className="desk-top"></div>
        <div className="keyboard"></div>
        <div className="mouse"></div>
        <div className="coffee">
          <div className="coffee-top"></div>
        </div>
        <div className="desk-leg leg-left"></div>
        <div className="desk-leg leg-right"></div>
      </div>
    </div>
  )
}

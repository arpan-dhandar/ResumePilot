import "../authLayout.scss"

// Moves the glow and tilts the robot by updating CSS variables (no re-renders)
const handlePointerMove = (e) => {
    const page = e.currentTarget
    const visual = page.querySelector(".auth-visual")
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight

    page.style.setProperty("--mouse-x", `${e.clientX}px`)
    page.style.setProperty("--mouse-y", `${e.clientY}px`)
    visual.style.setProperty("--tilt-x", `${(0.5 - y) * 30}deg`)
    visual.style.setProperty("--tilt-y", `${(x - 0.5) * 30}deg`)
}

// The glow covers the whole window, so it is not tied to one column
const glowStyle = {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    background: "radial-gradient(circle 280px at var(--mouse-x, 25%) var(--mouse-y, 45%), rgba(225, 3, 77, 0.13), transparent 100%)"
}

const AuthLayout = ({ title, subtitle, children, footer }) => {
    return (
        <main className="auth-layout" onPointerMove={handlePointerMove}>
            <div style={glowStyle} aria-hidden="true" />
            <div className="auth-card">
                <section
                    className="auth-visual"
                    aria-hidden="true"
                >
                    <span className="auth-brand">ResumePilot</span>
                    <div className="robot-float">
                        <div className="robot">
                            <span className="robot-antenna" />
                            <span className="robot-ear robot-ear--left" />
                            <span className="robot-ear robot-ear--right" />
                            <div className="robot-head">
                                <span className="robot-eye" />
                                <span className="robot-eye" />
                            </div>
                        </div>
                    </div>
                    <div className="robot-shadow" />
                    <p className="auth-tagline">Prepare for your next interview with confidence.</p>
                </section>

                <section className="auth-panel">
                    <h1>{title}</h1>
                    <p className="auth-subtitle">{subtitle}</p>
                    {children}
                    <p className="auth-footer">{footer}</p>
                </section>
            </div>
        </main>
    )
}

export default AuthLayout
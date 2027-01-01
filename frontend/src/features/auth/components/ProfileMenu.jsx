import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../hooks/useAuth"
import "./profileMenu.scss"

const ProfileMenu = () => {

    const { user, handleLogout } = useAuth()
    const navigate = useNavigate()
    const [ open, setOpen ] = useState(false)
    const menuRef = useRef(null)

    // Close on outside click or the Escape key
    useEffect(() => {
        if (!open) return

        const handleClickOutside = (e) => {
            if (!menuRef.current?.contains(e.target)) setOpen(false)
        }
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setOpen(false)
        }

        document.addEventListener("pointerdown", handleClickOutside)
        document.addEventListener("keydown", handleKeyDown)

        return () => {
            document.removeEventListener("pointerdown", handleClickOutside)
            document.removeEventListener("keydown", handleKeyDown)
        }
    }, [ open ])

    if (!user) return null

    const onLogout = async () => {
        setOpen(false)
        await handleLogout()
        navigate("/login")
    }

    return (
        <div className="profile-menu" ref={menuRef}>
            <button
                type="button"
                className="profile-avatar"
                onClick={() => setOpen(!open)}
                aria-label="Open profile menu"
                aria-expanded={open}
            >
                {user.username?.charAt(0).toUpperCase() || "U"}
            </button>

            {open && (
                <div className="profile-dropdown">
                    <p className="profile-name">{user.username}</p>
                    {user.email && <p className="profile-email">{user.email}</p>}
                    <button type="button" className="profile-logout" onClick={onLogout}>
                        Logout
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProfileMenu
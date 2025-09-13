import { useEffect, useState } from "react"
import { parseJwt } from "@/hooks/parseJWT"
import { ListUsersHook } from "@/hooks/ListUserHook"
import { translateRole } from "@/utils/Traslate"
import { LogOut } from "lucide-react" 

export default function UserInfo() {
  const [firstName, setFirstName] = useState<string>("")
  const [role, setRole] = useState<string>("")
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null
  const decoded = token ? parseJwt(token) : null
  const email = decoded?.sub
  const { users } = ListUsersHook()
  const currentUser = users.find((user) => user.email === email)

  useEffect(() => {
    if (currentUser) {
      const traslateRole = translateRole(currentUser.role)
      setFirstName(currentUser.firstName)
      setRole(traslateRole)
      localStorage.setItem("role", traslateRole)
      localStorage.setItem("fullName", currentUser.firstName)
    } else {
      const storedName = localStorage.getItem("fullName")
      const storedRole = localStorage.getItem("role")
      setFirstName(storedName || "")
      setRole(storedRole || "Usuario")
    }
  }, [currentUser])

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/Login"
  }

  return (
    <div className="text-gray-900 font-semibold p-4 flex flex-col items-center gap-2">
      {/* Avatar */}
      <div className="h-24 w-24 rounded-full shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-105 bg-gray-200 overflow-hidden group">
        {currentUser?.images && currentUser.images.length > 0 ? (
          <img
            src={
              currentUser.images.find((img) => img.primary)?.s3ImageKey ||
              currentUser.images[0].s3ImageKey
            }
            alt="Foto de perfil"
            className="w-full h-full object-cover"
            style={{ aspectRatio: "1/1" }}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-gray-300 to-gray-100">
            <span className="text-gray-800 text-3xl font-bold">
              {firstName ? firstName.charAt(0).toUpperCase() : "?"}
            </span>
          </div>
        )}
      </div>

      {/* Nombre y rol */}
      <p className="text-center">{firstName ? firstName : "Cargando..."}</p>
      <p className="text-center text-sm text-gray-600">
        {role ? role : "Cargando..."}
      </p>

      {/* Botón de logout */}
      <button
        onClick={handleLogout}
        className="mt-2 px-4 py-2 border-2 border-gray-800 text-gray-800 rounded-md transition-all duration-300 text-sm flex items-center gap-2 hover:bg-red-600 hover:text-white hover:border-red-600"
      >
        <LogOut className="w-5 h-5" />
        <span>Cerrar Sesión</span>
      </button>
    </div>
  )
}

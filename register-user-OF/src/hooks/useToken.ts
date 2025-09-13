import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import type { Role, CreateUserInput } from "@/types/User-Type";
import type { HookResult, TokenPayload } from "@/types/tokenInterface";

export function useTokenUserData(): HookResult {
  const [userData, setUserData] = useState<Partial<CreateUserInput>>({});
  const [userRole, setUserRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      console.error(" Token no encontrado en la URL");
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode<TokenPayload>(token);
      const { email, role, document_number, document_type, organizationId } = decoded;

      if (email && role && organizationId) {
        setUserRole(role);
        setUserData({
          email,
          role,
          active: true,
          documentNumber: document_number,
          documentType: document_type,
          organizationId,
        });
      } else {
        console.error("Email o organizationId no encontrados en el token");
      }
    } catch (error) {
      console.error("Error decodificando token:", error);
    }

    setLoading(false);
  }, []);
  return { userData, userRole, loading };
}

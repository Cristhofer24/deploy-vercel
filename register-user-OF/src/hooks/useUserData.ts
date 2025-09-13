import { useEffect, useState } from "react";

export function useUserData() {
  const [userData, setUserData] = useState<{ id: string; firstName: string; lastName: string } | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("id") || "";
    const firstName = localStorage.getItem("FirsName") || "";
    const lastName = localStorage.getItem("LastName") || "";
    setUserData({ id, firstName, lastName });
  }, []);

  return userData;
}

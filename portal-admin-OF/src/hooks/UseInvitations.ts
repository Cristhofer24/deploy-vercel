import { fetchAllInvitations } from "@/services/InvitationServices";
import type { Invitation } from "@/type/interfaceInvitation";
import { useEffect, useState } from "react";

type InvitationStatus = "PENDING" | "SENT" | "ERROR" | "EXPIRED";

interface StatusCount {
  PENDING: number;
  SENT: number;
  ERROR: number;
  EXPIRED: number;
}

export default function UseInvitations() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [statusCount, setStatusCount] = useState<StatusCount>({
    PENDING: 0,
    SENT: 0,
    ERROR: 0,
    EXPIRED: 0,
  });

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllInvitations();
      setInvitations(data);

      // Contar por estado
      const count: StatusCount = {
        PENDING: 0,
        SENT: 0,
        ERROR: 0,
        EXPIRED: 0,
      };

      data.forEach(inv => {
        const status = inv.status?.toUpperCase() as InvitationStatus;
        if (status in count) {
          count[status]++;
        }
      });

      setStatusCount(count);

    } catch (err: any) {
      setError(err.message || "Error al cargar invitaciones");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return {
    invitations,
    loading,
    error,
    refresh,
    setInvitations,
    statusCount, 
  };
}

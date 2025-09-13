
import { fetchAllInvitations, markInvitationsAsSent } from "@/services/InvitationServices";
import { SendMailService } from "@/services/SendEmail";
import { useState, type ReactNode, type RefObject } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { config } from "@/config";
import React from "react";
import InviteUrl from "@/react/widgets/invitations/InviteUrl";
import { useOrganization } from "@/react/hook/useOrganization";
import { useLocalStorage } from "./useLocalStorage";


const emailService = new SendMailService();
const REGISTER_URL = config.url.Register_url

// Componente simple para el email de invitación

export default function UseMasive(tableRef: RefObject<{ refresh?: () => void } | null>) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: ReactNode } | null>(null);
  
  // Obtener información de la organización
  const { value: organizationId } = useLocalStorage<string>('organizationId');
  const { organization } = useOrganization(organizationId);

  const sendMassiveEmails = async () => {
    setLoading(true);
    setStatus(null);

    // Verificar autenticación antes de proceder
    const token = localStorage.getItem(config.auth.tokenKey);
    if (!token) {
      setStatus({ type: "error", message: "Usuario no autenticado. Por favor, inicia sesión nuevamente." });
      setLoading(false);
      return;
    }

    try {
      const invitations = await fetchAllInvitations();
      const pendingInvitations = invitations.filter((inv) => inv.status === "PENDING");

      if (pendingInvitations.length === 0) {
        setStatus({ type: "error", message: "No hay invitaciones pendientes para enviar." });
        setLoading(false);
        return;
      }

      // Validar que las invitaciones tienen tokens válidos
      const invitationsWithoutToken = pendingInvitations.filter(inv => !inv.token);
      if (invitationsWithoutToken.length > 0) {
        setStatus({
          type: "error",
          message: `❌ ${invitationsWithoutToken.length} invitaciones no tienen token válido. Contacta al administrador.`
        });
        setLoading(false);
        return;
      }

      setStatus({ type: "success", message: `📧 Enviando ${pendingInvitations.length} invitaciones con tokens únicos...` });

      const results = await Promise.allSettled(
        pendingInvitations.map(async (inv) => {
          try {
            // Construir la URL con el token específico de cada invitación
            const url = inv.token
              ? `${REGISTER_URL}?token=${inv.token}`
              : `${REGISTER_URL}`;
            const html = renderToStaticMarkup(
              <InviteUrl 
                url={url} 
                role={inv.role || "STUDENT"} 
                organizationName={organization?.nameOrganization}
                organizationPhone={organization?.phoneOrganization}
                organizationEmail={organization?.emailOrganization}
              />
            );

            const result = await emailService.sendEmail({
              to: [inv.email],
              subject: `Invitación a OptiFace como ${inv.role === "TEACHER" ? "Profesor" : "Estudiante"}`,
              body: html,
            });

            if (result.error) {
              throw new Error(result.error.message || `Error al enviar invitación a ${inv.email}`);
            }

            return { success: true, email: inv.email, invitationId: inv.invitationId, token: inv.token };
          } catch (error) {
            console.error(`Error sending email to ${inv.email} (token: ${inv.token}):`, error);
            return {
              success: false,
              email: inv.email,
              invitationId: inv.invitationId,
              token: inv.token,
              error: error instanceof Error ? error.message : 'Error desconocido'
            };
          }
        }),
      );

      const successful = results.filter((r) => r.status === "fulfilled" && r.value.success);
      const failed = results.filter((r) => r.status === "rejected" ||
        (r.status === "fulfilled" && !r.value.success));

      if (failed.length > 0) {
        const failedDetails = failed.slice(0, 3).map((r) => {
          if (r.status === "fulfilled") {
            return `${r.value.email} (token: ${r.value.token?.substring(0, 8)}...)`;
          }
          return "correo desconocido";
        }).join(", ");

        setStatus({
          type: "error",
          message: `❌ ${failed.length} invitaciones fallaron. ✅ Éxito: ${successful.length}. ❌ Fallidos: ${failedDetails}${failed.length > 3 ? "..." : ""}`
        });
      } else {
        // Marcar todas las invitaciones como enviadas
        try {
          const invitations = await fetchAllInvitations();
          const pendingIds = invitations
            .filter(inv => inv.status === "PENDING")
            .map(inv => inv.invitationId);

          if (pendingIds.length > 0) {
            await markInvitationsAsSent(pendingIds);
          }

          setStatus({
            type: "success",
            message: `✅ Todas las ${successful.length} invitaciones fueron enviadas correctamente con tokens únicos.`
          });
        } catch (markError) {
          console.error("Error marking invitations as sent:", markError);
          setStatus({
            type: "success",
            message: `✅ Invitaciones enviadas correctamente con tokens únicos, pero hubo un problema al actualizar el estado.`
          });
        }
      }

      // Refrescar tabla
      if (tableRef.current?.refresh) {
        await tableRef.current.refresh();
      }

    } catch (error) {
      console.error("Error in sendMassiveEmails:", error);
      setStatus({
        type: "error",
        message: `Error al procesar invitaciones: ${error instanceof Error ? error.message : "Error desconocido"}`
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    status,
    sendMassiveEmails
  };
}


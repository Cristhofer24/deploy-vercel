import { sendBulkInvitations } from "@/services/InvitationServices";
import type { Invitation } from "@/type/interfaceInvitation";
import { useState } from "react";
import * as XLSX from "xlsx";
import { getOrganizationId } from "@/utils/auth"; 

export default function UseInvitationImporter(selectedRole: string, onRefreshTable: () => Promise<void> | void) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [roleWarning, setRoleWarning] = useState(false);

  async function importFile(file: File | undefined) {
    if (!selectedRole) {
      setRoleWarning(true);
      setMessage(null);
      return;
    }
    if (!file) return;

    setRoleWarning(false);
    setMessage(null);
    setLoading(true);

    try {
      const data = await new Promise<Invitation[]>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const workbook = XLSX.read(event.target?.result, { type: 'binary' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            const formattedData: Invitation[] = jsonData.map((row: any) => {
              const idColumn = Object.keys(row).find(key =>
                key.toLowerCase().includes('identification') ||
                key.toLowerCase().includes('identificacion') ||
                key.toLowerCase().includes('id') ||
                key.toLowerCase().includes('cedula')
              );
              const typeColumn = Object.keys(row).find(key =>
                key.toLowerCase().includes('type') ||
                key.toLowerCase().includes('tipo')
              );
              const emailColumn = Object.keys(row).find(key =>
                key.toLowerCase().includes('email') || key.toLowerCase().includes('correo')
              );
              const roleColumn = Object.keys(row).find(key =>
                key.toLowerCase().includes('role') || key.toLowerCase().includes('rol')
              );

              return {
                idInvitations: "",
                documentNumber: idColumn ? String(row[idColumn]) : '',
                documentType: typeColumn ? String(row[typeColumn]) : '',
                email: emailColumn ? String(row[emailColumn]) : '',
                role: roleColumn ? String(row[roleColumn]) : selectedRole,
                status: "PENDING",
              };
            });

            if (formattedData.length === 0) {
              reject(new Error('No se encontraron datos en el archivo. Verifica el formato.'));
            } else {
              resolve(formattedData);
            }
          } catch (error) {
            reject(error);
          }
        };

        reader.onerror = () => reject(new Error('Error al leer el archivo'));

        if (file.name.endsWith('.csv')) {
          reader.readAsText(file);
        } else {
          reader.readAsBinaryString(file);
        }
      });

      const organizationId = getOrganizationId();
      if (!organizationId) throw new Error("No se encontró organizationId");

      const invitationsWithOrganization = data.map(inv => ({
        ...inv,
       organizationId,
      }));
      const savedInvitations = await sendBulkInvitations(invitationsWithOrganization);
      setMessage('Carga de datos de manera Exitosa');
      if (onRefreshTable) await onRefreshTable();
      return savedInvitations;

    } catch (error: any) {
      setMessage(error.message || 'Error al procesar el archivo.');
    } finally {
      setLoading(false);
    }
  }
  return { loading, message, roleWarning, setRoleWarning, importFile, setMessage };
}

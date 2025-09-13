import { apiAxios } from "@/services/apiAxios";

export const getInstitutionId = (): string | null => {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
        return localStorage.getItem("organizationId");
    }
    return null;
};

export type InstitutionRecord = {
    organizationId: string;
    nameOrganization: string;
    addressOrganization?: string;
    phoneOrganization?: string;
    emailOrganization?: string;
};

/**
 * Obtiene todas las organizaciones desde el microservicio, vía proxy
 */
export const fetchAllInstitutions = async (): Promise<InstitutionRecord[]> => {
    try {
        const res = await apiAxios.get("/api/proxy/organizations?path=organization/all");

        const data = res.data;
        return Array.isArray(data)
            ? (data as InstitutionRecord[])
            : Array.isArray((data as any)?.data)
                ? ((data as any).data as InstitutionRecord[])
                : [];
    } catch (err) {
        console.error("Error al obtener organizaciones:", err);
        return [];
    }
};

/**
 * Obtiene y cachea el nombre de la organización actual
 */
export const getInstitutionName = async (): Promise<string | null> => {
    if (typeof window === "undefined") return null;
    const id = getInstitutionId();
    if (!id) return null;

    const cacheKey = `organizationName:${id}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) return cached;

    const list = await fetchAllInstitutions();
    const found = list.find((it) => it.organizationId === id);
    const name = found?.nameOrganization?.trim() || null;

    if (name) {
        localStorage.setItem(cacheKey, name);
    }

    return name;
};

/**
 * Limpia el cache del nombre de organización actual
 */
export const clearInstitutionNameCache = (): void => {
    if (typeof window === "undefined") return;
    const id = getInstitutionId();
    if (!id) return;
    localStorage.removeItem(`organizationName:${id}`);
};

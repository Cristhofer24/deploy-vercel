import { ListUser } from "@/services/UserListServices";
import type { UserOptions } from "@/type/interfaces";
import type { UserList } from "@/type/User-interface";
import { useEffect, useState } from "react";


export const ListUsersHook = ({ role, filterByName }: UserOptions = {}) => {
    const [users, setUsers] = useState<UserList[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            try {
                const ListUsers = new ListUser();
                const data = await ListUsers.getAllUsers();

                let filtered = data;

                if (role) {
                    filtered = filtered.filter(u => u.role === role);
                }
                if (filterByName) {
                    filtered = filtered.filter(u => u.firstName.toLowerCase().includes(
                        filterByName.toLowerCase()
                    ));
                }

                setUsers(filtered);
                setError(null);

            } catch (err: any) {
                setError(err.message || "Error al cargar los usuarios")
            } finally {
                setLoading(false);
            }


        }
        fetchUsers();

    }, [role, filterByName])

    return { users, loading, error }


}
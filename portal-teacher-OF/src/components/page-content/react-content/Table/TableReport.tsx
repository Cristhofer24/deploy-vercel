/*import { useEffect, useState } from "react";
import Table from "@/components/page-content/ui/ui-react/Table";
import type { UserList } from "@/type/User-interface";
import ModalInfo from "@/components/page-content/react-content/Modal/ModalInfo";
import { ListUser } from "@/services/UserListServices";

interface TableReportProps {
  searchTerm: string;
}

export default function TableReport({ searchTerm }: TableReportProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<UserList[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<UserList[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<UserList | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const ListUsers = new ListUser()
        const data = await ListUsers.getAllUsers();
        const studentData = data.filter(user => user.role === 'STUDENT');
        setStudents(studentData);
        setFilteredStudents(studentData);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Error al cargar los estudiantes");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  useEffect(() => {
    const filtered = students.filter(student => 
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const handleOpenModal = (student: UserList) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="w-full">
      <Table loading={loading}>
        <tr slot="headers">
          <th rowSpan={2} className="px-6 py-3">ID</th>
          <th rowSpan={2} className="px-6 py-3">Nombre Completo</th>
          <th rowSpan={2} className="px-6 py-3">Correo Electrónico</th>
          <th colSpan={3} className="px-6 py-3 text-center">Información</th>
        </tr>

        {error ? (
          <tr slot="rows">
            <td colSpan={6} className="p-4 text-center text-red-600 font-medium">
              {error}
            </td>
          </tr>
        ) : (
          filteredStudents.map((student) => (
            <tr key={student.id} slot="rows" className="group">
              <td className="p-4">{student.id}</td>
              <td className="p-4">{student.fullName}</td>
              <td className="p-4">{student.email}</td>
              <td colSpan={3} className="p-4 text-center">
                <button 
                  onClick={() => handleOpenModal(student)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                >
                  Ver Información
                </button>
              </td>
            </tr>
          ))
        )}
      </Table>

      <ModalInfo 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        student={selectedStudent}
      />
    </div>
  );
}*/

/*import { useState } from 'react'
import FloatingInput from '@/components/page-content/ui/ui-react/FloatingInput'
import RenderButton from '@/components/page-content/ui/ui-react/Button'
import SaveIcon from '@/icons/react/iconsSave'
import RenderFloatingSelect from '@/components/page-content/ui/ui-react/RederFloatingSelect'
import TableReport from '@/components/page-content/react-content/Table/TableReport'

export default function LoadReport() {
    const [searchTerm, setSearchTerm] = useState("");
    const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedCourse, setSelectedCourse] = useState("");

    const Course = [
        { value: "", label: "Seleccionar Curso", selected: false },
        { value: "1", label: "8vo Grado", selected: false },
        { value: "2", label: "9no Grado", selected: false },
        { value: "3", label: "10mo Grado", selected: false },
    ];

    const handleSearch = () => {
        // Aquí puedes implementar la lógica de búsqueda
        console.log("Buscando:", searchTerm);
    };

    const handleSave = () => {
        // Aquí puedes implementar la lógica para guardar
        console.log("Guardando asistencia para fecha:", currentDate, "curso:", selectedCourse);
    };

    return (
        <div>
            <div className='flex flex-col md:flex-row gap-4 w-full'>
                <div className='w-full md:w-2/3'>
                    <FloatingInput
                        type="text"
                        name="search"
                        id="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    >
                        Buscar estudiante
                    </FloatingInput>
                </div>
            </div>

            <div className='flex flex-col md:flex-row gap-4 w-full mt-4'>
                <div className='w-full md:w-1/3'>
                    <FloatingInput
                        type="date"
                        name="date"
                        id="date"
                        value={currentDate}
                        onChange={(e) => setCurrentDate(e.target.value)}
                    >
                        Fecha de asistencia
                    </FloatingInput>
                </div>
                <div className='w-full md:w-64 sm:mt-4'>
                    <RenderFloatingSelect
                        options={Course}
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                    >
                        Curso
                    </RenderFloatingSelect>
                </div>
                <div className='w-full md:w-64'>
                    <RenderButton
                        text="Guardar"
                        bg="bg-cincWhite"
                        bgi="bg-vibrantBlue"
                        icon={<SaveIcon className='text-cincWhite' />}
                        onClick={handleSave}
                    />
                </div>
            </div>
            <div className='w-full mt-4'>
                <TableReport searchTerm={searchTerm} />
            </div>
        </div>
    )
}*/


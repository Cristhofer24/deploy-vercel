import { useState } from "react";
import * as XLSX from "xlsx";
import { uploadCourses } from "@/services/CourseServices";
import type { TCourse } from "@/type/CourseInterface";

export default function useCourseImporter(onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function normalize(str: string) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') 
      .replace(/ñ/g, 'n') 
      .replace(/[^a-z]/g, ''); 
  }
  const codeKeys = ['codigo', 'code'];
  const nameKeys = ['nombre', 'name'];
  const yearKeys = ['anoescolar', 'schoolyear'];
  async function importFile(file: File | undefined) {
    if (!file) return;
    setLoading(true);
    setMessage(null);

    try {
      const data = await new Promise<Omit<TCourse, "courseid" | "createdAt" | "updatedAt">[]>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const workbook = XLSX.read(event.target?.result, { type: 'binary' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            const formattedData = jsonData.map((row: any) => {
              const keys = Object.keys(row).reduce((acc, key) => {
                acc[normalize(key)] = key;
                return acc;
              }, {} as Record<string, string>);
              const getValue = (possibleKeys: string[]) =>
                possibleKeys.map(k => row[keys[k]]).find(v => !!v) || '';
              const name = getValue(nameKeys);
              const code = getValue(codeKeys);
              const schoolYear = getValue(yearKeys);
              return {
                nameCourse: getValue(nameKeys),
                codeCourse: getValue(codeKeys),
                schoolYear: getValue(yearKeys),
               teacherId: null,
                acctive: true,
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
      await uploadCourses(data);
      setMessage('Cursos cargados exitosamente');
      onSuccess && onSuccess();
    } catch (error: any) {
      setMessage(error.message || 'Error al procesar el archivo.');
    } finally {
      setLoading(false);
    }
  }

  return { loading, message, importFile, setMessage };
} 
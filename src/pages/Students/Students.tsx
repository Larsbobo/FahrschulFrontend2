import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "@/hooks/useApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import CreateStudentModal from "@/components/modals/createStudent";
import { DataTable } from "./data-Table";
import type { Student } from "@/components/types/entityTypes";
import { studentColumns } from "./studen-columns";
import { Bold } from "lucide-react";

export default function StudentPage() {
  const { getStudents, deleteStudent } = useApi();
  const [students, setStudents] = useState<Student[]>([]);
  const [filter, setFilter] = useState("");
  const [visible, setVisible] = useState(false);
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getStudents();
      setStudents(data);
    };
    fetchStudents();
  }, [reload]);

  const filteredStudents = useMemo(() => {
    const q = filter.toLowerCase();
    return students.filter(
      (s) =>
        s.firstName.toLowerCase().includes(q) ||
        s.lastName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone?.toLowerCase().includes(q) ||
        s.mobile?.toLowerCase().includes(q)
    );
  }, [students, filter]);

  const handleDelete = async (student: Student) => {
    await deleteStudent(student);
    setReload((prev) => !prev);
  };

  return (
    <div className="flex flex-col h-[85vh] p-6 bg-gray-50 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-sm">
          <Input
            placeholder="Search students..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={() => setVisible(true)}>Create Student</Button>
      </div>

      <Card className="flex-1 overflow-auto shadow-md rounded-xl">  
         <CardHeader>
          <CardTitle>Schüler</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={studentColumns(handleDelete, (id:string) => navigate(`/students/${id}`))}
            data={filteredStudents}
          />
        </CardContent>
      </Card>

      <CreateStudentModal
        visible={visible}
        setVisible={setVisible}
        onCreated={() => setReload((p) => !p)}
      />
    </div>
  );
}

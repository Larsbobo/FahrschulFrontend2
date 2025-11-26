import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "@/hooks/useApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "../Students/data-Table";
import { teacherColumns } from "./Teachers";
import type { Teacher } from "@/components/types/entityTypes";

export default function TeacherPage() {
  const { getTeachers, deleteTeacher } = useApi();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filter, setFilter] = useState("");
  const [visible, setVisible] = useState(false);
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeachers = async () => {
      const data = await getTeachers();
      setTeachers(data);
    };
    fetchTeachers();
  }, [reload]);

  const filteredTeachers = useMemo(() => {
    const q = filter.toLowerCase();
    return teachers.filter(
      (t) =>
        t.firstName.toLowerCase().includes(q) ||
        t.lastName.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.phone?.toLowerCase().includes(q) ||
        t.mobile?.toLowerCase().includes(q)
    );
  }, [teachers, filter]);

  const handleDelete = async (teacher: Teacher) => {
    await deleteTeacher(teacher);
    setReload((prev) => !prev);
  };

  return (
    <div className="flex flex-col h-[85vh] p-6 bg-gray-50 dark:bg-gray-900">
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-sm">
          <Input
            placeholder="Search teachers..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">
            <i className="pi pi-search" />
          </span>
        </div>

        <Button onClick={() => setVisible(true)}>Create Teacher</Button>
      </div>

      {/* Table */}
      <Card className="flex-1 overflow-auto shadow-md rounded-xl">
        <CardHeader>
          <CardTitle>Lehrer</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={teacherColumns(
              handleDelete,
              (id: string) => navigate(`/teachers/${id}`)
            )}
            data={filteredTeachers}
          />
        </CardContent>
      </Card>

      {/* Create Modal */}
      
    </div>
  );
}

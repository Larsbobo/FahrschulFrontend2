import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import type { Teacher } from "@/components/types/entityTypes";

export const teacherColumns = (
  handleDelete: (teacher: Teacher) => void,
  navigate: (path: string) => void
): ColumnDef<Teacher>[] => [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "firstName",
    header: "First Name",
  },
  {
    accessorKey: "lastName",
    header: "Last Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => row.getValue("phone") || "—",
  },
  {
    accessorKey: "mobile",
    header: "Mobile",
    cell: ({ row }) => row.getValue("mobile") || "—",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => row.getValue("role") || "Teacher",
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const teacher = row.original;
      return (
        <div className="flex justify-center space-x-2">
          <Button
            variant="destructive"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(teacher);
            }}
          >
            <i className="pi pi-trash" />
          </Button>
        </div>
      );
    },
  },
];

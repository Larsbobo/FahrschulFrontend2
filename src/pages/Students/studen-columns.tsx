import { type ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import type { Student } from "@/components/types/entityTypes";

export const studentColumns = (
  handleDelete: (student: Student) => void,
  navigate: (path: string) => void
): ColumnDef<Student>[] => [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => <div className="text-sm">{row.getValue("id")}</div>,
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
  },
  {
    accessorKey: "mobile",
    header: "Mobile",
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const student = row.original;
      return (
        <div className="flex justify-center space-x-2">
          <Button
            variant="destructive"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(student);
            }}
          >
            <i className="pi pi-trash" />
          </Button>
        </div>
      );
    },
  },
];

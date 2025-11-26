import { useState } from "react";
import type { Student } from "../types/entityTypes";
import useApi from "@/hooks/useApi";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const { createStudent: apiCreateStudent } = useApi();

interface CreateStudentModalProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  onCreated: () => void;
}

const CreateStudentModal: React.FC<CreateStudentModalProps> = ({
  visible,
  setVisible,
  onCreated,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [type, setType] = useState("STUDENT");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!username || !password || !firstName || !lastName || !email) return;

    setLoading(true);
    try {
      const newStudent: Student = {
        username,
        password,
        firstName,
        lastName,
        email,
        phone,
        mobile,
        role: role as "STUDENT",
        type: type as "STUDENT",
      };
      await apiCreateStudent(newStudent);

      // Reset form
      setUsername("");
      setPassword("");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setMobile("");
      setRole("STUDENT");
      setType("STUDENT");

      onCreated();
      setVisible(false);
    } catch (err) {
      console.error("Error creating student:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={visible} onOpenChange={setVisible}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Student</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col space-y-1">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <Label htmlFor="mobile">Mobile</Label>
            <Input
              id="mobile"
              placeholder="Mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="mt-6 flex justify-end gap-2">
          <Button variant="default" onClick={() => setVisible(false)}>
            Cancel
          </Button>
          <Button variant="default" onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateStudentModal;

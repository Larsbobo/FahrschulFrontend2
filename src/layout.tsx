import { type ReactNode } from "react";
import { Button } from "./components/ui/button";
import { useAuth } from "./components/Auth/AuthContext";
import { Label } from "./components/ui/label";
import { useNavigate } from "react-router-dom";
import { UserCircle16SolidIcon } from "./components/ui/icons/heroicons-user-circle-16-solid";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "./components/ui/dropdown-menu";

export function Layout({ children }: { children: ReactNode }) {
      const { user, logout } = useAuth();
      const navigate = useNavigate();

  return (
  <div>
    {/* Header / top bar */}
    <div style={{width: "100vw", height: "60px", backgroundColor: "oklch(0.27 0.06 153)", zIndex: 1000, position: "relative", display: "flex", alignItems: "center", boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"}}>
      {/* Left-aligned group */}
      <div style={{display: "flex", alignItems: "center"}}>
        <Label className="text-white ml-4">Fahrschule Biedermann</Label>
      </div>

      {/* Centered group: absolutely centered inside the header */}
      <div style={{position: "absolute", left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "0.5rem"}}>
        <Button variant="default" className="text-white" onClick={() => navigate("/students")}>Schüler</Button>
        <Button variant="default" className="text-white" onClick={() => navigate("/teachers")}>Lehrer</Button>
        <Button variant="default" className="text-white" onClick={() => navigate("/vehicles")}>Fahrzuge</Button>
        <Button variant="default" className="text-white" onClick={() => navigate("/theory")}>Theorie</Button>
        <Button variant="default" className="text-white" onClick={() => navigate("/preise")}>Preise</Button>
      </div>

      {/* Right-aligned group */}
      <div style={{ right: "20px", position: "absolute", display: "flex", alignItems: "center", gap: "0.5rem"}}>
        <Button variant="default" className="text-white" >Hilfe</Button>
        <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="default"><UserCircle16SolidIcon scale={1.5} /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => navigate("/profile")}>
            Mein Profil
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          Abmelden
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
      </div>
    </div>
        
    <div className="layout">
      {children}
    </div>
    </div>
  );
}

import { Outlet } from "react-router"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@shadcn/components/ui/sidebar"
import { MenuAdmin } from "../components/MenuAdmin"

export const AdminPage = () => {
  return (
    <SidebarProvider>
      <MenuAdmin />
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-2">
          <SidebarTrigger />
        </header>
        <div className="p-4">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

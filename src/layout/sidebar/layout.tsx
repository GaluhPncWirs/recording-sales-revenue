import { AppSidebar } from "../../components/global/appSidebar/sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../../components/ui/sidebar";

function SidebarLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <main className="flex max-w-7xl mx-auto w-full">
        <AppSidebar />
        <SidebarInset>
          <div className="px-5 py-3">
            <SidebarTrigger className="mb-2" />
            {children}
          </div>
        </SidebarInset>
      </main>
    </SidebarProvider>
  );
}

export default SidebarLayout;

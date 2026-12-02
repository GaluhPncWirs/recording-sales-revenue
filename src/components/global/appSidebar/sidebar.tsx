import { BarChart2, Home, Package, ShoppingCart, User2 } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../ui/sidebar";
import { Link } from "react-router";

const dataList = [
  { id: 1, label: "Dashboard", path: "/", icon: Home },
  { id: 2, label: "Transaksi", path: "/transaksi", icon: ShoppingCart },
  { id: 3, label: "Produk", path: "/produk", icon: Package },
  { id: 4, label: "Laporan", path: "/laporan", icon: BarChart2 },
];

export function AppSidebar() {
  return (
    <Sidebar side="left" collapsible="icon" variant="inset">
      <SidebarHeader>
        <div className="flex gap-1 items-center group-data-[collapsible=icon]:flex-col-reverse">
          {/* <Image
                        src="/images/globalImg/logo-perusahaan.svg"
                        alt="logo"
                        width={500}
                        height={500}
                        className="size-14 group-data-[collapsible=icon]:size-8"
                        loading="eager"
                      /> */}
          <h2 className="group-data-[collapsible=icon]:hidden font-semibold">
            LPK samasamajinzai
          </h2>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {dataList.map((item) => {
            const Icon = item.icon;

            return (
              <SidebarMenuItem>
                <SidebarMenuButton size="default" className="py-5 px-3">
                  <Link
                    key={item.id}
                    to={item.path}
                    className="flex items-center gap-x-2"
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="flex gap-x-1 items-center">
            <SidebarMenuButton>
              <User2 /> Username
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

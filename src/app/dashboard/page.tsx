import { BookUser, FileStack, ShoppingCart, Wallet2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import SidebarLayout from "../../layout/sidebar/layout";
import { SummaryCard } from "../../components/local/dashboard/summaryCard";

function Dashboard() {
  return (
    <SidebarLayout>
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-wide">
            Selamat datang, user
          </h1>
          <p>Berikut ringkasan penjualan anda hari ini.</p>
        </div>
        <div>
          <Select>
            <SelectTrigger className="w-full max-w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="1-30-november-2026">
                  1 - 30 november 2026
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </header>
      <section>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <SummaryCard
            Icon={ShoppingCart}
            title="Total penjualan"
            total="Rp 1.500.000"
            description="+ 12.5% dari bulan yang lalu"
          />
          <SummaryCard
            Icon={Wallet2}
            title="Total pendapatan"
            total="Rp 1.500.000"
            description="+ 12.5% dari bulan yang lalu"
          />
          <SummaryCard
            Icon={BookUser}
            title="Produk terjual"
            total="130"
            description="+ 12.5% dari bulan yang lalu"
          />
          <SummaryCard
            Icon={FileStack}
            title="Rata-rata penjualan"
            total="Rp 1.500.000"
            description="+ 12.5% dari bulan yang lalu"
          />
        </div>
      </section>
    </SidebarLayout>
  );
}

export default Dashboard;

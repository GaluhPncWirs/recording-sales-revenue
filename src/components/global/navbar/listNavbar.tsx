import { BarChart2, Home, Package, ShoppingCart } from "lucide-react";
import { Link } from "react-router";

const dataList = [
  { id: 1, label: "Dashboard", path: "/", icon: Home },
  { id: 2, label: "Transaksi", path: "/transaksi", icon: ShoppingCart },
  { id: 3, label: "Produk", path: "/produk", icon: Package },
  { id: 4, label: "Laporan", path: "/laporan", icon: BarChart2 },
];

function ListNavbar() {
  return (
    <div className="flex flex-col gap-y-5">
      {dataList.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.id}
            to={item.path}
            className="flex items-center gap-x-2"
          >
            <Icon className="size-5 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default ListNavbar;

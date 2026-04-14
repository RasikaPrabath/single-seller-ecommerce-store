import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";

export const AdminDashboard = () => {
  const stats = [
    { icon: DollarSign, label: "Total Revenue", value: "$45,231.89", change: "+20.1%" },
    { icon: ShoppingBag, label: "Total Orders", value: "1,234", change: "+12.5%" },
    { icon: Users, label: "Total Customers", value: "5,234", change: "+18.2%" },
    { icon: TrendingUp, label: "Growth", value: "+12.5%", change: "+4.3%" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <stat.icon size={24} className="text-gray-400" />
              <span className="text-green-600 text-sm font-medium">{stat.change}</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

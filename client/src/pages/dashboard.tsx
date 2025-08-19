import { useQuery } from "@tanstack/react-query";
import KPICard from "@/components/dashboard/kpi-card";
import RecentOrders from "@/components/dashboard/recent-orders";
import QuickActions from "@/components/dashboard/quick-actions";
import RevenueChart from "@/components/dashboard/revenue-chart";
import ServiceTypes from "@/components/dashboard/service-types";
import { 
  ClipboardList, 
  DollarSign, 
  Users, 
  Package,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 animate-pulse">
              <div className="h-16 bg-secondary-100 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Órdenes Activas"
          value={stats?.activeOrders?.toString() || "0"}
          change="+12% vs mes anterior"
          changeType="positive"
          icon={ClipboardList}
          iconBg="bg-primary-100"
          iconColor="text-primary-500"
        />
        
        <KPICard
          title="Ingresos del Mes"
          value={stats?.monthlyRevenue || "$0"}
          change="+8.5% vs mes anterior"
          changeType="positive"
          icon={DollarSign}
          iconBg="bg-success-100"
          iconColor="text-success-500"
        />
        
        <KPICard
          title="Clientes Nuevos"
          value={stats?.newCustomers?.toString() || "0"}
          change="+25% vs mes anterior"
          changeType="positive"
          icon={Users}
          iconBg="bg-accent-100"
          iconColor="text-accent-600"
        />
        
        <KPICard
          title="Stock Bajo"
          value={stats?.lowStock?.toString() || "0"}
          change="Requiere atención"
          changeType="warning"
          icon={Package}
          iconBg="bg-warning-100"
          iconColor="text-warning-600"
        />
      </div>

      {/* Recent Orders and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <ServiceTypes />
      </div>
    </div>
  );
}

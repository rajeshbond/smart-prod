"use client";

import AuthGuard from "@/components/auth/AuthGuard";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardStats from "@/components/dashboard/DashboardStats";
import ShiftCard from "@/components/dashboard/ShiftCard";

import useDashboardData from "@/hooks/useDashboardData";

export default function DashboardPage() {
  const dashboard = useDashboardData();

  return (
    <AuthGuard>
      <DashboardLayout
        lastUpdated={dashboard.dataUpdatedAt}
        isFetching={dashboard.isFetching}
        isError={dashboard.isError}
      >
        {/* <DashboardStats
          rh={dashboard.data?.rh}
          lh={dashboard.data?.lh}
        /> */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          <ShiftCard
            data={dashboard.data?.rh}
            loading={dashboard.isLoading}
            error={dashboard.isError}
          />

          <ShiftCard
            data={dashboard.data?.lh}
            loading={dashboard.isLoading}
            error={dashboard.isError}
          />

        </div>

      </DashboardLayout>
    </AuthGuard>
  );
}
import type { Metadata } from "next";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";
import Board from "@/components/dashboard/Board";

export const metadata: Metadata = {
  title: "Board · Flowdesk",
};

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-ink">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col">
        <DashboardTopbar />
        <Board />
      </div>
    </div>
  );
}

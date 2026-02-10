import Header from "components/Header";
import StatsCard from "components/StatsCard";
import TripCard from "components/TripCard";

import { getAllUsers, getUser } from "~/appwrite/auth";

import type { Route } from "./+types/dashboard";

import { parseTripData } from "lib/utils";
import {
  Category,
  ChartComponent,
  ColumnSeries,
  DataLabel,
  Inject,
  SeriesCollectionDirective,
  SeriesDirective,
  SplineAreaSeries,
  Tooltip,
} from "@syncfusion/ej2-react-charts";
import { dashboardStats, userXAxis, useryAxis } from "~/constants";
import { getAllContratcts } from "~/appwrite/contracts";
import type { getAllContratctsResponse } from "~/index";

export const clientLoader = async () => {
  const contracts = await getAllContratcts(4, 0);
  return contracts;
};

const dashboard = ({ loaderData }: Route.ComponentProps) => {
  const contracts = loaderData as getAllContratctsResponse | null;

  return (
    <main className="dashboard wrapper">
      <Header
        title={"welcome User"}
        description="Track activity, trends and popular destinantion"
      />
      <section className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <StatsCard
            headerTitle="Total Users"
            total={dashboardStats.totalUsers}
            currentMonthCount={dashboardStats.usersJoin.currentMonth}
            lastMonthCount={dashboardStats.usersJoin.lastMonth}
          />
          <StatsCard
            headerTitle="Total Trips"
            total={dashboardStats.totalTrips}
            currentMonthCount={dashboardStats.tripsCreated.currentMonth}
            lastMonthCount={dashboardStats.tripsCreated.lastMonth}
          />
          <StatsCard
            headerTitle="Active Users Today"
            total={dashboardStats.userRole.total}
            currentMonthCount={dashboardStats.userRole.currentMonth}
            lastMonthCount={dashboardStats.userRole.lastMonth}
          />
        </div>
      </section>
      <section className="container">
        <h1 className="text-xl font-semibold text-dark-100">
          Contratos Activos
        </h1>
        <div className="trip-grid">
          {contracts?.allContracts.slice(0, 3).map((c) => (
            <div>{c.contratista}</div>
          ))}
        </div>
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">xc</section>
    </main>
  );
};

export default dashboard;

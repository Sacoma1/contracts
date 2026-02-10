export const runtime = "nodejs";

import Header from "components/Header";
import { parseTripData } from "lib/utils";

import type { Route } from "./+types/trips";
import { useSearchParams, type LoaderFunctionArgs } from "react-router";
import TripCard from "components/TripCard";
import { useState } from "react";
import { PagerComponent } from "@syncfusion/ej2-react-grids";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const limit = 8;
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1", 10);
  const offset = (page - 1) * limit;
};

const Trips = ({ loaderData }: Route.ComponentProps) => {
  const [searchParams] = useSearchParams();
  const initialPage = Number(searchParams.get("page") || "1");

  const [currentPage, setCurrentPage] = useState(initialPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.location.search = `?page=${page}`;
  };

  return (
    <main className="all-users">
      <Header
        title="Trips"
        description="View and edit AI-generative travel plans"
        ctaText="Create a trip"
        ctaUrl="/trips/create"
      />
      <section>
        <h1 className="p-25-semibold text-dark-100 mb-4">
          Manage Create Trips
        </h1>
      </section>
    </main>
  );
};

export default Trips;

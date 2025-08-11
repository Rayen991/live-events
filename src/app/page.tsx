"use client";

import * as React from "react";
import useSWR from "swr";
import { EventCard } from "../../components/event-card";
import { Filters } from "../../components/filters";
import { PaginationControls } from "../../components/pagination-controls";
import { ThemeToggle } from "../../components/theme-toggle";
import { events as mockEvents } from "../../data/events";
import { Skeleton } from "../../components/ui/skeleton";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function HomePage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [selectedPeriod, setSelectedPeriod] = React.useState("all");
  const [currentPage, setCurrentPage] = React.useState(1);
  const eventsPerPage = 6;
  const allCategories = React.useMemo(() => {
    const categories = new Set<string>();
    mockEvents.forEach((event) => categories.add(event.category));
    return Array.from(categories).sort();
  }, []);

  const apiUrl = `/api/events?page=${currentPage}&limit=${eventsPerPage}&search=${encodeURIComponent(
    searchQuery
  )}&category=${encodeURIComponent(
    selectedCategory
  )}&period=${encodeURIComponent(selectedPeriod)}`;

  const { data, error, isLoading } = useSWR(apiUrl, fetcher);

  const events = data?.events || [];
  const totalPages = data?.totalPages || 1;

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedPeriod]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-4xl font-bold">LiveEvents</h1>
        <ThemeToggle />
      </header>

      <section className="mb-8">
        <Filters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPeriod={selectedPeriod}
          setSelectedPeriod={setSelectedPeriod}
          allCategories={allCategories}
        />
      </section>

      <section>
        {error && (
          <div className="text-red-500 text-center">Failed to load events.</div>
        )}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: eventsPerPage }).map((_, i) => (
              <Skeleton key={i} className="h-[400px] w-full rounded-lg" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            No events found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {totalPages > 1 && (
        <section className="mt-8 flex justify-center">
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </section>
      )}
    </div>
  );
}

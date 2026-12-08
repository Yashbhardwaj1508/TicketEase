
import { useAuth } from "../context/auth-context";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router";
import { Input } from "@/components/ui/input";
import { AlertCircle, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PublishedEventSummary, SpringBootPagination } from "@/domain/domain";
import { listPublishedEvents, searchPublishedEvents } from "@/lib/api";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import PublishedEventCard from "@/components/published-event-card";
import { SimplePagination } from "@/components/simple-pagination";

const AttendeeLandingPage: React.FC = () => {
  const { isAuthenticated, isLoading, signinRedirect, signoutRedirect } =
    useAuth();

  const navigate = useNavigate();

  const [page, setPage] = useState(0);
  const [publishedEvents, setPublishedEvents] = useState<
    SpringBootPagination<PublishedEventSummary> | undefined
  >();
  const [error, setError] = useState<string | undefined>();
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [loadingEvents, setLoadingEvents] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoadingEvents(true);
      setError(undefined);

      try {
        const result = appliedQuery.trim()
          ? await searchPublishedEvents(appliedQuery.trim(), page)
          : await listPublishedEvents(page);

        setPublishedEvents(result);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error has occurred");
        }
      } finally {
        setLoadingEvents(false);
      }
    };

    fetchEvents();
  }, [page, appliedQuery]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPage(0);
    setAppliedQuery(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    setPage(0);
    setAppliedQuery("");
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Nav */}
      <div className="flex justify-end p-4 container mx-auto">
        {isAuthenticated ? (
          <div className="flex gap-4">
            <Button
              onClick={() => navigate("/dashboard")}
              className="cursor-pointer"
            >
              Dashboard
            </Button>
            <Button
              className="cursor-pointer"
              onClick={() => signoutRedirect()}
            >
              Log out
            </Button>
          </div>
        ) : (
          <div className="flex gap-4">
            <Button className="cursor-pointer" onClick={() => signinRedirect()}>
              Log in
            </Button>
          </div>
        )}
      </div>

      {/* Hero */}
      <div className="container mx-auto px-4 mb-8">
        <div className="bg-[url(/organizers-landing-hero.png)] bg-cover min-h-[200px] rounded-lg bg-bottom md:min-h-[250px]">
          <div className="bg-black/45 min-h-[200px] md:min-h-[250px] p-8 md:p-20">
            <h1 className="text-2xl font-bold mb-4">
              Find Tickets to Your Next Event
            </h1>

            <form onSubmit={handleSearch} className="flex gap-2 max-w-lg">
              <Input
                className="bg-white text-black"
                placeholder="Search events or venues..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <Button type="submit" className="cursor-pointer">
                <Search />
              </Button>

              {appliedQuery && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClear}
                  className="cursor-pointer"
                >
                  <X />
                  Clear
                </Button>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="px-4 mb-4">
          <Alert variant="destructive" className="bg-gray-900 border-red-700">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Events */}
      {loadingEvents ? (
        <p className="text-center py-10">Loading events...</p>
      ) : (
        <>
          <div className="px-4 mb-4">
            <h2 className="text-xl font-semibold">
              {appliedQuery
                ? `Search results for "${appliedQuery}"`
                : "Upcoming Events"}
            </h2>
          </div>

          {publishedEvents?.content?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4 md:grid-cols-4">
              {publishedEvents.content.map((publishedEvent) => (
                <PublishedEventCard
                  publishedEvent={publishedEvent}
                  key={publishedEvent.id}
                />
              ))}
            </div>
          ) : (
            <p className="text-center py-10 text-gray-400">
              {appliedQuery
                ? "No events found. Try a different search."
                : "No published events available."}
            </p>
          )}

          {publishedEvents && publishedEvents.totalPages > 1 && (
            <div className="w-full flex justify-center py-8">
              <SimplePagination
                pagination={publishedEvents}
                onPageChange={setPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AttendeeLandingPage;


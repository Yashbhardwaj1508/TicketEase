import NavBar from "@/components/nav-bar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getOrganizerStats, OrganizerStats } from "@/lib/api";
import {
  AlertCircle,
  CalendarDays,
  Ticket,
  IndianRupee,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/auth-context";

const OrganizerStatsPage: React.FC = () => {
  const { isLoading, user } = useAuth();

  const [stats, setStats] = useState<OrganizerStats | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (isLoading || !user?.access_token) {
      return;
    }

    const fetchStats = async () => {
      try {
        setError(undefined);
        setLoadingStats(true);

        const data = await getOrganizerStats(user.access_token);
        setStats(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error has occurred");
        }
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, [isLoading, user]);

  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Organizer Dashboard</h1>
          <p className="text-gray-400 mt-2">
            Overview of your events, ticket sales and revenue.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-gray-900 border-red-700">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {loadingStats && (
          <p className="text-gray-400 py-8">Loading statistics...</p>
        )}

        {!loadingStats && !error && stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-900 border-gray-700 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Total Events</span>
                  <CalendarDays className="h-6 w-6 text-blue-400" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-blue-400">
                  {stats.totalEvents}
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Events created by you
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Tickets Sold</span>
                  <Ticket className="h-6 w-6 text-green-400" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-400">
                  {stats.ticketsSold}
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Successfully purchased tickets
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Total Revenue</span>
                  <IndianRupee className="h-6 w-6 text-yellow-400" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-yellow-400">
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 2,
                  }).format(stats.totalRevenue)}
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Revenue from purchased tickets
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerStatsPage;


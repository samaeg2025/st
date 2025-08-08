import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Eye, Edit, Trash2, Search, Zap, Users } from "lucide-react";
import { useToast } from "@/hooks/useToast";

// Fetch wrestling events or matches from the backend
const getWrestlingData = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/wrestling"); // Assuming this is the endpoint for wrestling data
    if (!response.ok) throw new Error("Failed to fetch wrestling data");
    const data = await response.json();
    return data.wrestlingEvents;
  } catch (error) {
    console.error("Error fetching wrestling data:", error);
    throw error;
  }
};

// Delete wrestling event
const deleteWrestlingEvent = async (id: string) => {
  try {
    const response = await fetch(`http://localhost:5000/api/wrestling/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete event");
  } catch (error) {
    console.error("Error deleting wrestling event:", error);
    throw error;
  }
};

export function WrestlingPage() {
  const [wrestlingEvents, setWrestlingEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const fetchWrestlingData = async () => {
      try {
        const data = await getWrestlingData();
        setWrestlingEvents(data);
        setFilteredEvents(data);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load wrestling events",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWrestlingData();
  }, [toast]);

  useEffect(() => {
    let filtered = wrestlingEvents;

    if (searchTerm) {
      filtered = filtered.filter((event) =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEvents(filtered);
  }, [wrestlingEvents, searchTerm]);

  const handleDeleteEvent = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await deleteWrestlingEvent(id);
      setWrestlingEvents(wrestlingEvents.filter((event) => event.id !== id));
      toast({
        title: "Success",
        description: "Event deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Wrestling Events
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Manage and view your wrestling events
          </p>
        </div>
        <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
          <Link to="/wrestling/add">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Link>
        </Button>
      </div>

      {/* Search */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Wrestling Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded"></div>
                  <div className="h-3 bg-gray-300 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-300 rounded w-4/6"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredEvents.length === 0 ? (
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
          <CardContent className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Users className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No events found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              {searchTerm
                ? "Try adjusting your search criteria"
                : "Get started by creating your first wrestling event"}
            </p>
            <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              <Link to="/wrestling/add">
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                      {event.name}
                    </CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                      {event.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Power Level */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Power Level
                    </span>
                    <span className={`text-sm font-bold ${getPowerColor(event.power)}`}>
                      {event.power}/100
                    </span>
                  </div>
                  <Progress value={event.power} className="h-2" />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-gray-500">
                    Rank #{event.rank}
                  </div>
                  <div className="flex gap-1">
                    <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Link to={`/wrestling/${event.id}`}>
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Link to={`/wrestling/${event.id}/edit`}>
                        <Edit className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

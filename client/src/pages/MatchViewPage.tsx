import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Edit, Trash2, Calendar, Zap, Users } from "lucide-react";
import { getMatchById, deleteMatch, Match } from "@/api/matches";
import { useToast } from "@/hooks/useToast";

export function MatchViewPage() {
  const { id } = useParams<{ id: string }>();
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchMatch = async () => {
      if (!id) return;

      try {
        console.log("Fetching match data for ID:", id);
        const response = await getMatchById(id) as { match: Match };
        setMatch(response.match);
        console.log("Match data loaded:", response.match.name);
      } catch (error) {
        console.error("Error fetching match:", error);
        toast({
          title: "Error",
          description: "Failed to load match data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMatch();
  }, [id, toast]);

  const handleDeleteMatch = async () => {
    if (!match || !confirm("Are you sure you want to delete this match?")) return;

    try {
      console.log('Deleting match:', match._id);
      await deleteMatch(match._id);
      toast({
        title: "Success",
        description: "Match deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting match:', error);
      toast({
        title: "Error",
        description: "Failed to delete match",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-red-500";
    if (score >= 75) return "text-orange-500";
    if (score >= 50) return "text-yellow-500";
    if (score >= 30) return "text-blue-500";
    return "text-gray-500";
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-1/4 mb-6"></div>
          <div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div>
          <div className="h-64 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardContent className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">
            Match not found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            The match you're looking for doesn't exist or has been deleted.
          </p>
          <Button asChild>
            <Link to="/matches">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Matches
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/matches">Matches</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{match.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {match.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">{match.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(match.date)}
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              Participants: {match.participants.join(", ")}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to={`/matches/${match._id}/edit`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Link>
          </Button>
          <Button variant="destructive" onClick={handleDeleteMatch}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Match Statistics */}
        <div className="lg:col-span-2">
          <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Match Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-medium">Score</span>
                <span className={`font-bold text-lg ${getMatchColor(match.score)}`}>
                  {match.score}/100
                </span>
              </div>
              <Progress value={match.score} className="h-3" />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Winner</span>
                  <span className="font-bold text-lg">{match.winner}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Match Participants */}
        <div>
          <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Participants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {match.participants.map((participant, index) => (
                  <li key={index} className="text-gray-600 dark:text-gray-300">
                    {participant}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

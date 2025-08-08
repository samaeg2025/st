import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Edit, Trash2, Calendar, Crown, Zap, Users, Sword } from "lucide-react";
import { getCharacterById, deleteCharacter, Character } from "@/api/characters";
import { useToast } from "@/hooks/useToast";

export function CharacterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCharacter = async () => {
      if (!id) return;

      try {
        console.log('Fetching character details for ID:', id);
        const response = await getCharacterById(id) as { character: Character };
        setCharacter(response.character);
        console.log('Character loaded:', response.character.englishName);
      } catch (error) {
        console.error('Error fetching character:', error);
        toast({
          title: "Error",
          description: "Failed to load character",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id, toast]);

  const handleDeleteCharacter = async () => {
    if (!character || !confirm("Are you sure you want to delete this character?")) return;

    try {
      console.log('Deleting character:', character._id);
      await deleteCharacter(character._id);
      toast({
        title: "Success",
        description: "Character deleted successfully",
      });
      navigate('/characters');
    } catch (error) {
      console.error('Error deleting character:', error);
      toast({
        title: "Error",
        description: "Failed to delete character",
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

  const getPowerColor = (power: number) => {
    if (power >= 90) return "text-red-500";
    if (power >= 75) return "text-orange-500";
    if (power >= 60) return "text-yellow-500";
    if (power >= 40) return "text-blue-500";
    return "text-gray-500";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank <= 3) return <Crown className="w-5 h-5 text-gray-400" />;
    return <Sword className="w-5 h-5 text-gray-400" />;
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

  if (!character) {
    return (
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardContent className="p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">
            Character not found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            The character you're looking for doesn't exist or has been deleted.
          </p>
          <Button asChild>
            <Link to="/characters">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Characters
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
              <Link to="/characters">Characters</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{character.englishName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            {getRankIcon(character.currentRank)}
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {character.englishName}
            </h1>
          </div>
          <h2 className="text-xl text-gray-600 dark:text-gray-300 font-medium">
            {character.arabicName}
          </h2>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(character.createdAt)}
            </div>
            <div className="flex items-center gap-1">
              <Crown className="w-4 h-4" />
              Rank #{character.currentRank}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to={`/characters/${character._id}/edit`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Link>
          </Button>
          <Button variant="destructive" onClick={handleDeleteCharacter}>
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Character Images */}
        <div className="lg:col-span-1">
          <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src={character.defaultImage}
                    alt={character.englishName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://via.placeholder.com/400x400/6366f1/ffffff?text=${character.englishName}`;
                    }}
                  />
                </div>

                {/* Image Navigation */}
                {character.additionalImages && character.additionalImages.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {character.additionalImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCharacter({ ...character, defaultImage: image })}
                        className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors"
                      >
                        <img
                          src={image}
                          alt={`${character.englishName} Image ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/64x64/6366f1/ffffff?text=${index + 1}`;
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Character Stats */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Character Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Power Level */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Power Level</span>
                  <span className={`font-bold text-lg ${getPowerColor(character.currentPower)}`}>
                    {character.currentPower}/100
                  </span>
                </div>
                <Progress value={character.currentPower} className="h-3" />
              </div>

              {/* Rank */}
              <div className="flex items-center justify-between">
                <span className="font-medium">Current Rank</span>
                <div className="flex items-center gap-2">
                  {getRankIcon(character.currentRank)}
                  <span className="font-bold text-lg">#{character.currentRank}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Relationships */}
          <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Relationships</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {character.currentPartner ? (
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-green-600" />
                    <span className="font-medium">Current Partner</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    Partner ID: {character.currentPartner}
                  </Badge>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-500">No Current Partner</span>
                  </div>
                </div>
              )}

              {character.currentEnemy ? (
                <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Sword className="w-4 h-4 text-red-600" />
                    <span className="font-medium">Current Enemy</span>
                  </div>
                  <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                    Enemy ID: {character.currentEnemy}
                  </Badge>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Sword className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-500">No Current Enemy</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

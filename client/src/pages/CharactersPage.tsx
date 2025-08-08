import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Eye, Edit, Trash2, Search, Zap, Users, Crown } from "lucide-react";
import { getCharacters, deleteCharacter, Character } from "@/api/characters";
import { useToast } from "@/hooks/useToast";

export function CharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        console.log('Fetching characters...');
        const response = await getCharacters();
        // Sort by power level (highest first)
        const sortedCharacters = response.characters.sort((a, b) => b.currentPower - a.currentPower);
        setCharacters(sortedCharacters);
        setFilteredCharacters(sortedCharacters);
        console.log('Characters loaded:', response.characters.length);
      } catch (error) {
        console.error('Error fetching characters:', error);
        toast({
          title: "Error",
          description: "Failed to load characters",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [toast]);

  useEffect(() => {
    let filtered = characters;

    if (searchTerm) {
      filtered = filtered.filter(character =>
        character.arabicName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        character.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        character.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCharacters(filtered);
  }, [characters, searchTerm]);

  const handleDeleteCharacter = async (id: string) => {
    if (!confirm("Are you sure you want to delete this character?")) return;

    try {
      console.log('Deleting character:', id);
      await deleteCharacter(id);
      setCharacters(characters.filter(character => character._id !== id));
      toast({
        title: "Success",
        description: "Character deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting character:', error);
      toast({
        title: "Error",
        description: "Failed to delete character",
        variant: "destructive",
      });
    }
  };

  const getPowerColor = (power: number) => {
    if (power >= 90) return "text-red-500";
    if (power >= 75) return "text-orange-500";
    if (power >= 60) return "text-yellow-500";
    if (power >= 40) return "text-blue-500";
    return "text-gray-500";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-4 h-4 text-yellow-500" />;
    if (rank <= 3) return <Crown className="w-4 h-4 text-gray-400" />;
    return <Users className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Characters
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Manage your character roster and their stats
          </p>
        </div>
        <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
          <Link to="/characters/add">
            <Plus className="w-4 h-4 mr-2" />
            Add Character
          </Link>
        </Button>
      </div>

      {/* Search */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search characters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Characters Grid */}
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
                  <div className="h-8 bg-gray-300 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredCharacters.length === 0 ? (
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
          <CardContent className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Users className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-300 mb-2">
              No characters found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              {searchTerm
                ? "Try adjusting your search criteria"
                : "Get started by creating your first character"}
            </p>
            <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              <Link to="/characters/add">
                <Plus className="w-4 h-4 mr-2" />
                Create Character
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCharacters.map((character) => (
            <Card key={character._id} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                      {character.englishName}
                    </CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                      {character.arabicName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {getRankIcon(character.currentRank)}
                    <span className="text-sm font-bold text-gray-600 dark:text-gray-300">
                      #{character.currentRank}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">
                  {character.description}
                </p>

                {/* Power Level */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Power Level
                    </span>
                    <span className={`text-sm font-bold ${getPowerColor(character.currentPower)}`}>
                      {character.currentPower}/100
                    </span>
                  </div>
                  <Progress value={character.currentPower} className="h-2" />
                </div>

                {/* Relationships */}
                <div className="space-y-2">
                  {character.currentPartner && (
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        <Users className="w-3 h-3 mr-1" />
                        Partner
                      </Badge>
                    </div>
                  )}
                  {character.currentEnemy && (
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="text-xs">
                        <Sword className="w-3 h-3 mr-1" />
                        Enemy
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-gray-500">
                    Rank #{character.currentRank}
                  </div>
                  <div className="flex gap-1">
                    <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Link to={`/characters/${character._id}`}>
                        <Eye className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Link to={`/characters/${character._id}/edit`}>
                        <Edit className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDeleteCharacter(character._id)}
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

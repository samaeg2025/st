import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft, Save, Users, Zap, Edit } from "lucide-react";
import { getCharacterById, updateCharacter, deleteCharacter, Character } from "@/api/characters";
import { useToast } from "@/hooks/useToast";

interface CharacterFormData {
  englishName: string;
  arabicName: string;
  description: string;
  currentRank: number;
  currentPower: number;
  currentPartner?: string;
  currentEnemy?: string;
}

export function EditCharacterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<CharacterFormData>();

  useEffect(() => {
    const fetchCharacter = async () => {
      if (!id) return;

      try {
        console.log('Fetching character for editing:', id);
        const response = await getCharacterById(id) as { character: Character };
        setCharacter(response.character);
        setValue("englishName", response.character.englishName);
        setValue("arabicName", response.character.arabicName);
        setValue("description", response.character.description);
        setValue("currentRank", response.character.currentRank);
        setValue("currentPower", response.character.currentPower);
        setValue("currentPartner", response.character.currentPartner || "");
        setValue("currentEnemy", response.character.currentEnemy || "");
      } catch (error) {
        console.error("Error fetching character:", error);
        toast({
          title: "Error",
          description: "Failed to load character",
          variant: "destructive",
        });
      }
    };

    fetchCharacter();
  }, [id, setValue, toast]);

  const onSubmit = async (data: CharacterFormData) => {
    setLoading(true);
    try {
      console.log('Updating character with data:', data);
      await updateCharacter(id, data);
      toast({
        title: "Success",
        description: "Character updated successfully",
      });
      navigate(`/characters/${id}`);
    } catch (error) {
      console.error('Error updating character:', error);
      toast({
        title: "Error",
        description: "Failed to update character",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this character?")) {
      try {
        console.log('Deleting character:', id);
        await deleteCharacter(id);
        toast({
          title: "Success",
          description: "Character deleted successfully",
        });
        navigate("/characters");
      } catch (error) {
        console.error("Error deleting character:", error);
        toast({
          title: "Error",
          description: "Failed to delete character",
          variant: "destructive",
        });
      }
    }
  };

  if (!character) {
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
            <BreadcrumbLink asChild>
              <Link to={`/characters/${id}`}>Character Details</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Edit</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Edit Character
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Modify character details
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to={`/characters/${id}`}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Character
          </Link>
        </Button>
      </div>

      {/* Form */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="w-5 h-5 text-purple-500" />
            Edit Character Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* English Name */}
            <div className="space-y-2">
              <Label htmlFor="englishName">English Name</Label>
              <Input
                id="englishName"
                {...register("englishName", { required: "English name is required" })}
                placeholder="Enter English name..."
                className="text-lg"
              />
              {errors.englishName && <p className="text-sm text-red-500">{errors.englishName.message}</p>}
            </div>

            {/* Arabic Name */}
            <div className="space-y-2">
              <Label htmlFor="arabicName">Arabic Name</Label>
              <Input
                id="arabicName"
                {...register("arabicName", { required: "Arabic name is required" })}
                placeholder="أدخل الاسم العربي..."
                dir="rtl"
                className="text-lg"
              />
              {errors.arabicName && <p className="text-sm text-red-500">{errors.arabicName.message}</p>}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description/Bio</Label>
              <Textarea
                id="description"
                {...register("description", { required: "Description is required" })}
                placeholder="Describe the character's background, abilities, and personality..."
                className="min-h-32"
              />
              {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
            </div>

            {/* Rank */}
            <div className="space-y-2">
              <Label htmlFor="currentRank">Current Rank</Label>
              <Input
                id="currentRank"
                type="number"
                min="1"
                {...register("currentRank", {
                  required: "Rank is required",
                  min: { value: 1, message: "Rank must be at least 1" },
                })}
                className="text-lg"
              />
              {errors.currentRank && <p className="text-sm text-red-500">{errors.currentRank.message}</p>}
            </div>

            {/* Power */}
            <div className="space-y-2">
              <Label htmlFor="currentPower">Current Power</Label>
              <Input
                id="currentPower"
                type="number"
                min="1"
                max="100"
                {...register("currentPower", {
                  required: "Power is required",
                  min: { value: 1, message: "Power must be at least 1" },
                  max: { value: 100, message: "Power must not exceed 100" },
                })}
                className="text-lg"
              />
              {errors.currentPower && <p className="text-sm text-red-500">{errors.currentPower.message}</p>}
            </div>

            {/* Relationships */}
            <div className="space-y-2">
              <Label>Current Partner</Label>
              <Select
                {...register("currentPartner")}
                placeholder="Select Partner"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Partner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {/* Add other partners here */}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Current Enemy</Label>
              <Select
                {...register("currentEnemy")}
                placeholder="Select Enemy"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Enemy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {/* Add other enemies here */}
                </SelectContent>
              </Select>
            </div>

            {/* Submit and Delete Buttons */}
            <div className="flex justify-between gap-4 pt-6">
              <Button type="button" variant="outline" onClick={handleDelete}>
                Delete
              </Button>
              <Button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

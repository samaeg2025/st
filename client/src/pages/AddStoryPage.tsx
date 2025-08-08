import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft, Save, PenTool, Sparkles } from "lucide-react";
import { createStory } from "@/api/stories";
import { useToast } from "@/hooks/useToast";

interface StoryFormData {
  title: string;
  language: "arabic" | "english";
  creationMethod: "manual" | "ai";
  numberOfCharacters: number;
  characters: string[];
  genre: string;
  content?: string;
  aiInstructions?: string;
}

export function AddStoryPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [creationMethod, setCreationMethod] = useState<"manual" | "ai">("manual");

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<StoryFormData>({
    defaultValues: {
      creationMethod: "manual",
      numberOfCharacters: 2,
      characters: [],
      genre: "adventure",
    },
  });

  const watchedLanguage = watch("language");
  const watchedNumberOfCharacters = watch("numberOfCharacters");

  const onSubmit = async (data: StoryFormData) => {
    setLoading(true);
    try {
      console.log("Creating story with data:", data);
      await createStory(data);
      toast({
        title: "Success",
        description: "Story created successfully",
      });
      navigate("/stories");
    } catch (error) {
      console.error("Error creating story:", error);
      toast({
        title: "Error",
        description: "Failed to create story",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const genres = [
    { value: "adventure", label: "Adventure" },
    { value: "fantasy", label: "Fantasy" },
    { value: "mystery", label: "Mystery" },
    { value: "romance", label: "Romance" },
    { value: "sci-fi", label: "Sci-Fi" },
    { value: "horror", label: "Horror" },
    { value: "comedy", label: "Comedy" },
    { value: "drama", label: "Drama" },
  ];

  const mockCharacters = [
    { id: "char1", name: "Brave Warrior", arabicName: "المحارب الشجاع" },
    { id: "char2", name: "Wise Sorceress", arabicName: "الساحرة الحكيمة" },
    { id: "char3", name: "Dark Villain", arabicName: "الشرير المظلم" },
    { id: "char4", name: "Noble Knight", arabicName: "الفارس النبيل" },
    { id: "char5", name: "Clever Thief", arabicName: "اللص الماكر" },
  ];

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
              <Link to="/stories">Stories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Add Story</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Story
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Create an exciting new story with characters and genre
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/stories">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories
          </Link>
        </Button>
      </div>

      {/* Form */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="w-5 h-5 text-purple-500" />
            Story Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Story Title</Label>
              <Input
                id="title"
                {...register("title", { required: "Title is required" })}
                placeholder="Enter story title..."
                className="text-lg"
              />
              {errors.title && <p className="text-sm text-red-500">{errors.title.message}</p>}
            </div>

            {/* Language and Creation Method */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Language</Label>
                <Select onValueChange={(value) => setValue("language", value as "arabic" | "english")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="arabic">العربية (Arabic)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Creation Method</Label>
                <RadioGroup
                  value={creationMethod}
                  onValueChange={(value) => {
                    setCreationMethod(value as "manual" | "ai");
                    setValue("creationMethod", value as "manual" | "ai");
                  }}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="manual" id="manual" />
                    <Label htmlFor="manual" className="flex items-center gap-2">
                      <PenTool className="w-4 h-4" />
                      Manual
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ai" id="ai" />
                    <Label htmlFor="ai" className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      AI Generated
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Characters and Genre */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="numberOfCharacters">Number of Characters (max 12)</Label>
                <Input
                  id="numberOfCharacters"
                  type="number"
                  min="1"
                  max="12"
                  {...register("numberOfCharacters", {
                    required: "Number of characters is required",
                    min: { value: 1, message: "At least 1 character required" },
                    max: { value: 12, message: "Maximum 12 characters allowed" },
                  })}
                />
                {errors.numberOfCharacters && <p className="text-sm text-red-500">{errors.numberOfCharacters.message}</p>}
              </div>

              <div className="space-y-2">
                <Label>Genre</Label>
                <Select value={watch("genre")} onValueChange={(value) => setValue("genre", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent>
                    {genres.map((genre) => (
                      <SelectItem key={genre.value} value={genre.value}>
                        {genre.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Character Selection */}
            {watchedLanguage && (
              <div className="space-y-2">
                <Label>Select Characters</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
                  {mockCharacters.slice(0, watchedNumberOfCharacters || 2).map((character) => (
                    <div key={character.id} className="flex items-center space-x-2 p-2 bg-white dark:bg-gray-700 rounded">
                      <input
                        type="checkbox"
                        id={character.id}
                        className="rounded"
                        onChange={(e) => {
                          const currentCharacters = watch("characters") || [];
                          if (e.target.checked) {
                            setValue("characters", [...currentCharacters, character.id]);
                          } else {
                            setValue("characters", currentCharacters.filter((id) => id !== character.id));
                          }
                        }}
                      />
                      <Label htmlFor={character.id} className="text-sm">
                        {watchedLanguage === "arabic" ? character.arabicName : character.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Content or AI Instructions */}
            {creationMethod === "manual" ? (
              <div className="space-y-2">
                <Label htmlFor="content">Story Content</Label>
                <Textarea
                  id="content"
                  {...register("content", { required: "Story content is required for manual creation" })}
                  placeholder="Write your story here..."
                  className="min-h-64 text-base leading-relaxed"
                />
                {errors.content && <p className="text-sm text-red-500">{errors.content.message}</p>}
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="aiInstructions">AI Instructions</Label>
                <Textarea
                  id="aiInstructions"
                  {...register("aiInstructions", { required: "AI instructions are required for AI generation" })}
                  placeholder="Describe what kind of story you want the AI to create..."
                  className="min-h-32"
                />
                {errors.aiInstructions && <p className="text-sm text-red-500">{errors.aiInstructions.message}</p>}
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Provide detailed instructions for the AI to generate your story based on the selected characters and genre.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6">
              <Button type="button" variant="outline" asChild>
                <Link to="/stories">Cancel</Link>
              </Button>
              <Button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create Story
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

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileUpload } from "@/components/ui/file-upload";
import { ArrowLeft, Save, Users, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/useToast";
import { createCharacter } from "@/api/characters";

interface CharacterFormData {
  arabicName: string;
  englishName: string;
  description: string;
  currentPartner?: string;
  currentEnemy?: string;
  currentRank: number;
  currentPower: number;
}

export function AddCharacterPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [defaultImageFile, setDefaultImageFile] = useState<File | null>(null);
  const [additionalImageFiles, setAdditionalImageFiles] = useState<File[]>([]);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<CharacterFormData>({
    defaultValues: {
      currentRank: 1,
      currentPower: 50
    }
  });

  const onSubmit = async (data: CharacterFormData) => {
    setLoading(true);
    try {
      const result = await createCharacter(data, defaultImageFile || undefined, additionalImageFiles);
      toast({
        title: "Success",
        description: "Character created successfully",
      });
      navigate("/characters");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create character",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const mockCharacters = [
    { id: 'char1', name: 'Brave Warrior', arabicName: 'المحارب الشجاع' },
    { id: 'char2', name: 'Wise Sorceress', arabicName: 'الساحرة الحكيمة' },
    { id: 'char3', name: 'Dark Villain', arabicName: 'الشرير المظلم' },
    { id: 'char4', name: 'Noble Knight', arabicName: 'الفارس النبيل' },
    { id: 'char5', name: 'Clever Thief', arabicName: 'اللص الماكر' }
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
              <Link to="/characters">Characters</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Add Character</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Character
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Add a new character to your roster
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/characters">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Characters
          </Link>
        </Button>
      </div>

      {/* Form */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-500" />
            Character Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Names */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="englishName">English Name</Label>
                <Input
                  id="englishName"
                  {...register('englishName', { required: 'English name is required' })}
                  placeholder="Enter English name..."
                />
                {errors.englishName && (
                  <p className="text-sm text-red-500">{errors.englishName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="arabicName">Arabic Name</Label>
                <Input
                  id="arabicName"
                  {...register('arabicName', { required: 'Arabic name is required' })}
                  placeholder="أدخل الاسم العربي..."
                  dir="rtl"
                />
                {errors.arabicName && (
                  <p className="text-sm text-red-500">{errors.arabicName.message}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description/Bio</Label>
              <Textarea
                id="description"
                {...register('description', { required: 'Description is required' })}
                placeholder="Describe the character's background, abilities, and personality..."
                className="min-h-32"
              />
              {errors.description && (
                <p className="text-sm text-red-500">{errors.description.message}</p>
              )}
            </div>

            {/* Images */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Default Image (Main Character Image)
                </Label>
                <FileUpload
                  onFilesChange={(files) => setDefaultImageFile(files[0] || null)}
                  maxFiles={1}
                  multiple={false}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Additional Images (Optional)
                </Label>
                <FileUpload
                  onFilesChange={setAdditionalImageFiles}
                  maxFiles={5}
                  multiple={true}
                />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Upload up to 5 additional images for your character
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="currentRank">Current Rank</Label>
                <Input
                  id="currentRank"
                  type="number"
                  min="1"
                  {...register('currentRank', {
                    required: 'Rank is required',
                    min: { value: 1, message: 'Rank must be at least 1' }
                  })}
                />
                {errors.currentRank && (
                  <p className="text-sm text-red-500">{errors.currentRank.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentPower">Current Power (1-100)</Label>
                <Input
                  id="currentPower"
                  type="number"
                  min="1"
                  max="100"
                  {...register('currentPower', {
                    required: 'Power level is required',
                    min: { value: 1, message: 'Power must be at least 1' },
                    max: { value: 100, message: 'Power cannot exceed 100' }
                  })}
                />
                {errors.currentPower && (
                  <p className="text-sm text-red-500">{errors.currentPower.message}</p>
                )}
              </div>
            </div>

            {/* Relationships */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Current Partner</Label>
                <Select onValueChange={(value) => setValue('currentPartner', value === 'none' ? undefined : value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select partner (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Partner</SelectItem>
                    {mockCharacters.map((character) => (
                      <SelectItem key={character.id} value={character.id}>
                        {character.name} ({character.arabicName})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Current Enemy</Label>
                <Select onValueChange={(value) => setValue('currentEnemy', value === 'none' ? undefined : value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select enemy (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Enemy</SelectItem>
                    {mockCharacters.map((character) => (
                      <SelectItem key={character.id} value={character.id}>
                        {character.name} ({character.arabicName})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6">
              <Button type="button" variant="outline" asChild>
                <Link to="/characters">Cancel</Link>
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
                    Create Character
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

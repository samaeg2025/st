import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Settings, Palette, Type, Zap, RotateCcw } from "lucide-react";
import { getSettings, updateSettings, resetSettings, AppSettings } from "@/api/settings";
import { useToast } from "@/hooks/useToast";

export function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const { register, handleSubmit, setValue, watch, reset } = useForm<AppSettings>();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        console.log("Fetching app settings...");
        const response = await getSettings() as { settings: AppSettings };
        reset(response.settings);
        console.log("Settings loaded");
      } catch (error) {
        console.error("Error fetching settings:", error);
        toast({
          title: "Error",
          description: "Failed to load settings",
          variant: "destructive",
        });
      } finally {
        setInitialLoading(false);
      }
    };

    fetchSettings();
  }, [reset, toast]);

  const onSubmit = async (data: AppSettings) => {
    setLoading(true);
    try {
      console.log("Updating settings:", data);
      await updateSettings(data);
      toast({
        title: "Success",
        description: "Settings updated successfully",
      });
    } catch (error) {
      console.error("Error updating settings:", error);
      toast({
        title: "Error",
        description: "Failed to update settings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("Are you sure you want to reset all settings to default?")) return;

    try {
      console.log("Resetting settings to default...");
      const response = await resetSettings() as { settings: AppSettings };
      reset(response.settings);
      toast({
        title: "Success",
        description: "Settings reset to default",
      });
    } catch (error) {
      console.error("Error resetting settings:", error);
      toast({
        title: "Error",
        description: "Failed to reset settings",
        variant: "destructive",
      });
    }
  };

  const watchedTheme = watch("theme");
  const watchedTitleFontSize = watch("titleFontSize");
  const watchedBodyFontSize = watch("bodyFontSize");

  if (initialLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
          <div className="h-96 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Customize your RMV Stories experience
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Theme Settings */}
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-500" />
              Theme Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Dark Mode</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Switch between light and dark themes
                </p>
              </div>
              <Switch
                checked={watchedTheme === "dark"}
                onCheckedChange={(checked) => setValue("theme", checked ? "dark" : "light")}
              />
            </div>

            {/* Color Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    {...register("primaryColor")}
                    className="w-16 h-10 p-1 rounded"
                  />
                  <Input
                    {...register("primaryColor")}
                    placeholder="#3b82f6"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="secondaryColor"
                    type="color"
                    {...register("secondaryColor")}
                    className="w-16 h-10 p-1 rounded"
                  />
                  <Input
                    {...register("secondaryColor")}
                    placeholder="#8b5cf6"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Typography Settings */}
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Type className="w-5 h-5 text-blue-500" />
              Typography Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Font Sizes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Title Font Size: {watchedTitleFontSize}px</Label>
                  <Slider
                    value={[watchedTitleFontSize || 24]}
                    onValueChange={(value) => setValue("titleFontSize", value[0])}
                    min={16}
                    max={48}
                    step={2}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="titleColor">Title Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="titleColor"
                      type="color"
                      {...register("titleColor")}
                      className="w-16 h-10 p-1 rounded"
                    />
                    <Input
                      {...register("titleColor")}
                      placeholder="#1f2937"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Body Font Size: {watchedBodyFontSize}px</Label>
                  <Slider
                    value={[watchedBodyFontSize || 16]}
                    onValueChange={(value) => setValue("bodyFontSize", value[0])}
                    min={12}
                    max={24}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bodyColor">Body Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="bodyColor"
                      type="color"
                      {...register("bodyColor")}
                      className="w-16 h-10 p-1 rounded"
                    />
                    <Input
                      {...register("bodyColor")}
                      placeholder="#374151"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Font Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Arabic Font</Label>
                <Select onValueChange={(value) => setValue("arabicFont", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Arabic font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ArabicFont1">Arabic Font 1</SelectItem>
                    <SelectItem value="ArabicFont2">Arabic Font 2</SelectItem>
                    <SelectItem value="ArabicFont3">Arabic Font 3</SelectItem>
                    <SelectItem value="ArabicFont4">Arabic Font 4</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>English Font</Label>
                <Select onValueChange={(value) => setValue("englishFont", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select English font" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EnglishFont1">English Font 1</SelectItem>
                    <SelectItem value="EnglishFont2">English Font 2</SelectItem>
                    <SelectItem value="EnglishFont3">English Font 3</SelectItem>
                    <SelectItem value="EnglishFont4">English Font 4</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Configuration */}
        <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              AI Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="aiInstructions">General AI Instructions</Label>
              <Textarea
                id="aiInstructions"
                {...register("aiInstructions")}
                placeholder="Enter general instructions that will be prepended to all AI requests..."
                className="min-h-32"
              />
              <p className="text-sm text-gray-600 dark:text-gray-300">
                These instructions will be automatically added to all AI-generated content requests.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Default
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Settings className="w-4 h-4 mr-2" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

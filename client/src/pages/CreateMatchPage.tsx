import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePicker } from "@/components/ui/date-picker";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowLeft, Save, Calendar, Users, PenTool } from "lucide-react";
import { createMatch } from "@/api/matches";
import { useToast } from "@/hooks/useToast";

interface MatchFormData {
  name: string;
  date: string;
  venue: string;
  description: string;
  participants: string[];
}

export function CreateMatchPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<MatchFormData>({
    defaultValues: {
      participants: [],
    },
  });

  const participants = [
    { id: "char1", name: "Brave Warrior", arabicName: "المحارب الشجاع" },
    { id: "char2", name: "Wise Sorceress", arabicName: "الساحرة الحكيمة" },
    { id: "char3", name: "Dark Villain", arabicName: "الشرير المظلم" },
    { id: "char4", name: "Noble Knight", arabicName: "الفارس النبيل" },
    { id: "char5", name: "Clever Thief", arabicName: "اللص الماكر" },
  ];

  const onSubmit = async (data: MatchFormData) => {
    setLoading(true);
    try {
      console.log("Creating match with data:", data);
      await createMatch(data);
      toast({
        title: "Success",
        description: "Match created successfully",
      });
      navigate("/matches");
    } catch (error) {
      console.error("Error creating match:", error);
      toast({
        title: "Error",
        description: "Failed to create match",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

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
            <BreadcrumbPage>Create Match</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Match
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Create a new match for your wrestling event</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/matches">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Matches
          </Link>
        </Button>
      </div>

      {/* Form */}
      <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="w-5 h-5 text-purple-500" />
            Match Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Match Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Match Name</Label>
              <Input
                id="name"
                {...register("name", { required: "Match name is required" })}
                placeholder="Enter match name..."
                className="text-lg"
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            {/* Match Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Match Date</Label>
              <DatePicker
                id="date"
                {...register("date", { required: "Match date is required" })}
                placeholder="Select match date"
              />
              {errors.date && <p className="text-sm text-red-500">{errors.date.message}</p>}
            </div>

            {/* Venue */}
            <div className="space-y-2">
              <Label htmlFor="venue">Venue</Label>
              <Input
                id="venue"
                {...register("venue", { required: "Venue is required" })}
                placeholder="Enter venue name..."
                className="text-lg"
              />
              {errors.venue && <p className="text-sm text-red-500">{errors.venue.message}</p>}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Match Description</Label>
              <Textarea
                id="description"
                {...register("description", { required: "Description is required" })}
                placeholder="Describe the match details..."
                className="min-h-32"
              />
              {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
            </div>

            {/* Participants */}
            <div className="space-y-2">
              <Label>Select Participants</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex items-center space-x-2 p-2 bg-white dark:bg-gray-700 rounded">
                    <input
                      type="checkbox"
                      id={participant.id}
                      className="rounded"
                      onChange={(e) => {
                        const currentParticipants = watch("participants") || [];
                        if (e.target.checked) {
                          setValue("participants", [...currentParticipants, participant.id]);
                        } else {
                          setValue("participants", currentParticipants.filter((id) => id !== participant.id));
                        }
                      }}
                    />
                    <Label htmlFor={participant.id} className="text-sm">
                      {participant.name} ({participant.arabicName})
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-6">
              <Button type="button" variant="outline" asChild>
                <Link to="/matches">Cancel</Link>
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
                    Create Match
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

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSurveyStore, SurveySubmission } from "@/store/surveyStore";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trash2, Edit, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { statesAndDistricts, states } from "@/data/locations";

const AdminPage = () => {
  const router = useRouter();
  const { toast } = useToast();
  const { submissions, updateSubmission, deleteSubmission } = useSurveyStore();
  const { isAdminAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push("/admin/login");
    }
  }, [isAdminAuthenticated, router]);

  const [selectedSubmission, setSelectedSubmission] =
    useState<SurveySubmission | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<Partial<SurveySubmission>>({});
  const [filterSurvey, setFilterSurvey] = useState<string>("all");

  const filteredSubmissions =
    filterSurvey === "all"
      ? submissions
      : submissions.filter((s) => s.surveyNumber === parseInt(filterSurvey));

  const handleView = (submission: SurveySubmission) => {
    setSelectedSubmission(submission);
    setIsEditMode(false);
  };

  const handleEdit = (submission: SurveySubmission) => {
    setSelectedSubmission(submission);
    setEditData(submission);
    setIsEditMode(true);
  };

  const handleSave = () => {
    if (selectedSubmission && editData) {
      updateSubmission(selectedSubmission.id, editData);
      toast({
        title: "Success",
        description: "Submission updated successfully",
      });
      setSelectedSubmission(null);
      setIsEditMode(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this submission?")) {
      deleteSubmission(id);
      toast({
        title: "Deleted",
        description: "Submission deleted successfully",
      });
    }
  };

  const handleStateChange = (value: string) => {
    setEditData({ ...editData, state: value, district: "" });
  };

  const availableDistricts = editData.state
    ? statesAndDistricts[editData.state as keyof typeof statesAndDistricts] ||
      []
    : [];

  const ageOptions = [
    "25-க்குள்",
    "26 - 35",
    "36 - 50",
    "51 - 65",
    "65-க்கு மேல்",
  ];

  const workOptions = [
    "தமிழக அரசு ஊழியர் / TN Govt. Servant",
    "மத்திய அரசு ஊழியர் / Central Govt. Servant",
    "சுய தொழில் / Self Employed",
    "தனியார் நிறுவன பணியாளர் / Private company employee",
    "வெளிநாட்டில் வேலை செய்பவர் / Working in Abroad",
    "வெளிநாட்டு வாழ் இந்தியர் / NRI",
    "கல்லூரி / பள்ளி மாணவர் / Student",
    "மேற்கண்ட ஏதுமில்லை / None of the above",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-accent/5 to-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <div className="flex gap-2">
            <Button onClick={logout} variant="outline">
              Logout
            </Button>
            <Button onClick={() => router.push("/")} variant="outline">
              Back to Home
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Survey Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Submissions</p>
                <p className="text-2xl font-bold">{submissions.length}</p>
              </div>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div key={num} className="p-4 bg-accent/10 rounded-lg">
                  <p className="text-sm text-muted-foreground">Survey {num}</p>
                  <p className="text-2xl font-bold">
                    {submissions.filter((s) => s.surveyNumber === num).length}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submissions Table */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Submissions</CardTitle>
              <Select value={filterSurvey} onValueChange={setFilterSurvey}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by survey" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Surveys</SelectItem>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      Survey {num}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Survey</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Work Details</TableHead>
                    <TableHead>State</TableHead>
                    <TableHead>District</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubmissions.map((submission) => (
                    <TableRow key={submission.id}>
                      <TableCell>Survey {submission.surveyNumber}</TableCell>
                      <TableCell>{submission.name}</TableCell>
                      <TableCell>{submission.email}</TableCell>
                      <TableCell>{submission.phone}</TableCell>
                      <TableCell>{submission.age}</TableCell>
                      <TableCell>{submission.workDetails}</TableCell>
                      <TableCell>{submission.state}</TableCell>
                      <TableCell>{submission.district}</TableCell>
                      <TableCell>
                        {new Date(
                          submission.submittedAt
                        ).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleView(submission)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(submission)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(submission.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Dialog */}
        <Dialog
          open={!!selectedSubmission}
          onOpenChange={() => setSelectedSubmission(null)}
        >
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Edit Submission" : "View Submission"}
              </DialogTitle>
            </DialogHeader>

            {selectedSubmission && (
              <div className="space-y-4">
                <div>
                  <Label>Survey Number</Label>
                  <p className="text-sm text-muted-foreground">
                    Survey {selectedSubmission.surveyNumber}
                  </p>
                </div>

                <div>
                  <Label>Question</Label>
                  <p className="text-sm text-muted-foreground">
                    {selectedSubmission.question}
                  </p>
                </div>

                {isEditMode ? (
                  <>
                    <div>
                      <Label htmlFor="edit-answer">Answer</Label>
                      <Textarea
                        id="edit-answer"
                        value={editData.answer || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, answer: e.target.value })
                        }
                      />
                    </div>

                    <div>
                      <Label htmlFor="edit-name">Name</Label>
                      <Input
                        id="edit-name"
                        value={editData.name || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                      />
                    </div>

                    <div>
                      <Label htmlFor="edit-email">Email</Label>
                      <Input
                        id="edit-email"
                        type="email"
                        value={editData.email || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, email: e.target.value })
                        }
                      />
                    </div>

                    <div>
                      <Label htmlFor="edit-phone">Phone</Label>
                      <Input
                        id="edit-phone"
                        value={editData.phone || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, phone: e.target.value })
                        }
                      />
                    </div>

                    <div>
                      <Label htmlFor="edit-age">Age</Label>
                      <Select
                        value={editData.age || ""}
                        onValueChange={(value) =>
                          setEditData({ ...editData, age: value })
                        }
                      >
                        <SelectTrigger id="edit-age">
                          <SelectValue placeholder="Select age group" />
                        </SelectTrigger>
                        <SelectContent>
                          {ageOptions.map((age) => (
                            <SelectItem key={age} value={age}>
                              {age}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="edit-work">Work Details</Label>
                      <Select
                        value={editData.workDetails || ""}
                        onValueChange={(value) =>
                          setEditData({ ...editData, workDetails: value })
                        }
                      >
                        <SelectTrigger id="edit-work">
                          <SelectValue placeholder="Select work type" />
                        </SelectTrigger>
                        <SelectContent>
                          {workOptions.map((work) => (
                            <SelectItem key={work} value={work}>
                              {work}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="edit-state">State</Label>
                      <Select
                        value={editData.state || ""}
                        onValueChange={handleStateChange}
                      >
                        <SelectTrigger id="edit-state">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          {states.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {editData.state && (
                      <div>
                        <Label htmlFor="edit-district">District</Label>
                        <Select
                          value={editData.district || ""}
                          onValueChange={(value) =>
                            setEditData({ ...editData, district: value })
                          }
                        >
                          <SelectTrigger id="edit-district">
                            <SelectValue placeholder="Select district" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableDistricts.map((district) => (
                              <SelectItem key={district} value={district}>
                                {district}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div>
                      <Label>Answer</Label>
                      <p className="text-sm">{selectedSubmission.answer}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Name</Label>
                        <p className="text-sm">{selectedSubmission.name}</p>
                      </div>
                      <div>
                        <Label>Email</Label>
                        <p className="text-sm">{selectedSubmission.email}</p>
                      </div>
                      <div>
                        <Label>Phone</Label>
                        <p className="text-sm">{selectedSubmission.phone}</p>
                      </div>
                      <div>
                        <Label>Age</Label>
                        <p className="text-sm">{selectedSubmission.age}</p>
                      </div>
                      <div>
                        <Label>Work Details</Label>
                        <p className="text-sm">{selectedSubmission.workDetails}</p>
                      </div>
                      <div>
                        <Label>State</Label>
                        <p className="text-sm">{selectedSubmission.state}</p>
                      </div>
                      <div>
                        <Label>District</Label>
                        <p className="text-sm">{selectedSubmission.district}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            <DialogFooter>
              {isEditMode ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedSubmission(null)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>Save Changes</Button>
                </>
              ) : (
                <Button onClick={() => setSelectedSubmission(null)}>
                  Close
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminPage;

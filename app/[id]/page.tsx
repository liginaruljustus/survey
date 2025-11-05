"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { surveys } from "@/lib/surveys";
import SurveyLayout from "@/components/SurveyLayout";
import QuestionCard from "@/components/QuestionCard";
import { PersonalInfoFields } from "@/components/PersonalInfoFields";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSurveyStore } from "@/store/surveyStore";

export default function SurveyPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const addSubmission = useSurveyStore((state) => state.addSubmission);

  const surveyId = Number(id);
  const survey = surveys.find((s) => s.id === surveyId);

  const [formData, setFormData] = useState({
    answer: "",
    name: "",
    email: "",
    phone: "",
    age: "",
    state: "",
    district: "",
    workDetails: "",
  });

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  if (!survey) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-3xl font-bold text-destructive">Survey not found</h1>
        <Button variant="outline" onClick={() => router.push("/")}>
          Back to Home
        </Button>
      </div>
    );
  }

  // ✅ Tamil options for each survey
  const options: Record<number, string[]> = {
    1: ["ஆம்", "இல்லை"],
    2: [
      "ஏம்.ஜி.ஆர்", "சிவாஜி கணேசன்", "ரஜினி காந்த்", "கமல் ஹாசன்", "விஜயகாந்த்",
      "விஜய்", "அஜித் குமார்", "சூர்யா", "சிம்பு", "தனுஷ்",
      "சிவகார்த்திகேயன்", "இவர்களில் எவருமில்லை",
    ],
    3: ["சச்சின் டென்டுல்கர்", "விராட் கோலி", "மகேந்திர சிங் தோனி", "ரோகித் சர்மா", "இவர்களில் எவருமில்லை"],
    4: [
      "தி.மு.க.", "அ.தி.மு.க.", "காங்கிரஸ்", "பா.ஜ.க.", "பா.ம.க.", "ந.த.க.",
      "த.வெ.க.", "வி.சி.க.", "கம்யூனிஸ்ட்", "ம.நீ.ம.", "ம.தி.மு.க.", "தே.மு.திக.",
      "இவைகளில் எதுவுமில்லை",
    ],
    5: [
      "ஜனநாயகன்", "ஜெயிலர் - 2", "இந்தியன் - 3", "அஜித் - 64", "பராசக்தி",
      "கருப்பு", "தனூஷ் - 54", "சிம்பு - 50", "இவைகளில் எதுவுமில்லை",
    ],
    6: [
      "கோட்", "வேட்டையன்", "தக் லைப்", "விடா முயற்சி", "கங்குவா",
      "இட்லி கடை", "மதராசி", "இவைகளில் எதுவுமில்லை",
    ],
    7: [
      "Chennai Super Kings", "Mumbai Indians", "Sunrisers Hyderabad",
      "Royal Challengers Bengaluru", "Delhi Capitals", "Gujarat Titans",
      "Kolkata Knight Riders", "Lucknow Super Giants",
      "Punjab Kings", "Rajasthan Royals",
    ],
    8: [
    "மகாத்மா காந்தி",
    "நேருஜி",
    "டாக்டர் அம்பேத்கர்",
    "நேதாஜி சுபாஷ் சந்திர போஸ்",
    "இந்திரா காந்தி",
    "அடல் பிஹாரி வாஜ்பாய்",
    "நரேந்திர மோடி",
    "தந்தை பெரியார்",
    "பெருந்தலைவர் காமராஜர்",
    "பசும்பொன் முத்துராமலிங்க தேவர்",
    "மூதறிஞர் ராஜாஜி",
    "அறிஞர் அண்ணா",
    "கலைஞர் கருணாநிதி",
    "புரட்சித் தலைவர் எம்.ஜி.ஆர்.",
    "A.P.J. அப்துல் கலாம்",
  ],
  };

  const handleOptionChange = (option: string) => {
    if (surveyId === 1) {
      // radio button → single selection
      setSelectedOptions([option]);
    } else {
      // checkbox → toggle selection
      setSelectedOptions((prev) =>
        prev.includes(option)
          ? prev.filter((item) => item !== option)
          : [...prev, option]
      );
    }
  };

  const handlePersonalInfoChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalAnswer =
      options[surveyId]?.length > 0
        ? selectedOptions.join(", ")
        : formData.answer;

    addSubmission({
      surveyNumber: survey.id,
      question: survey.question,
      answer: finalAnswer,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      age: formData.age,
      state: formData.state,
      district: formData.district,
      workDetails: formData.workDetails,
    });

    toast({
      title: "Survey Submitted!",
      description: `Thank you for completing ${survey.title}.`,
    });

    router.push("/completion");
  };

  return (
    <SurveyLayout currentPage={1} totalPages={1}>
      <form onSubmit={handleSubmit} className="animate-in fade-in duration-500">
        <QuestionCard number={survey.id} question={survey.question}>
          {options[surveyId] ? (
            <div className="flex flex-col gap-3 mt-4">
              {options[surveyId].map((option, index) => (
                <label
                  key={index}
                  className="flex items-center gap-3 cursor-pointer border p-2 rounded-lg hover:bg-muted transition"
                >
                  <input
                    type={surveyId === 1 ? "radio" : "checkbox"}
                    name="survey-option"
                    value={option}
                    checked={selectedOptions.includes(option)}
                    onChange={() => handleOptionChange(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          ) : (
            <Textarea
              value={formData.answer}
              onChange={(e) =>
                setFormData({ ...formData, answer: e.target.value })
              }
              placeholder="உங்கள் பதிலை இங்கே எழுதவும் / Enter your answer here..."
              className="min-h-[100px]"
              required
            />
          )}
        </QuestionCard>

        {/* Personal Information Section */}
        <div className="mt-6 p-6 rounded-lg bg-card border">
          <h3 className="text-lg font-semibold mb-4">
            தனிப்பட்ட தகவல்கள் / Personal Information
          </h3>
          <PersonalInfoFields
            formData={formData}
            onChange={handlePersonalInfoChange}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-4 mt-8">
          <Button
            type="button"
            onClick={() => router.push("/")}
            variant="outline"
            size="lg"
          >
            Back to Home
          </Button>
          <Button
            type="submit"
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            Submit Survey
          </Button>
        </div>
      </form>
    </SurveyLayout>
  );
}

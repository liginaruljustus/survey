"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ClipboardList } from "lucide-react";

const Index = () => {
  const router = useRouter();

  const surveys = [
    {
      id: 1,
      title: "தமிழக அரசு ஊழியர்கள் கருத்துக்கணிப்பு",
      description: "தமிழக அரசு ஊழியர்களுக்கு பழைய ஓய்வூதிய திட்டம் வழங்கப்படுவது குறித்து உங்கள் கருத்து",
    },
    {
      id: 2,
      title: "திரைப்பட ஆர்வலர்கள் கருத்துக்கணிப்பு",
      description: "உங்களை கவர்ந்த கதாநாயகன் யார் என்பதைப் பகிரவும்",
    },
    {
      id: 3,
      title: "விளையாட்டு ரசிகர்கள் கருத்துக்கணிப்பு",
      description: "உங்களை அதிகம் கவர்ந்த இந்திய கிரிக்கெட் வீரர் யார் என்பதைச் சொல்லுங்கள்",
    },
    {
      id: 4,
      title: "அரசியல் சார்ந்த கருத்துக்கணிப்பு",
      description: "தாங்கள் வாக்களிக்க விரும்பும் அரசியல் கட்சி எது?",
    },
    {
      id: 5,
      title: "தமிழ் திரைப்பட எதிர்பார்ப்பு கருத்துக்கணிப்பு",
      description: "நீங்கள் அதிகம் எதிர்பார்க்கும் தமிழ் திரைப்படம் எது என்பதைப் பகிரவும்",
    },
    {
      id: 6,
      title: "திரைப்பட மதிப்பீடு கருத்துக்கணிப்பு",
      description: "உங்கள் எதிர்பார்ப்பை பூர்த்தி செய்யாத திரைப்படம் எது?",
    },
    {
      id: 7,
      title: "கிரிக்கெட் ரசிகர்கள் கருத்துக்கணிப்பு",
      description: "2026 IPL கோப்பையை வெல்ல வேண்டுமென நீங்கள் விரும்பும் அணி எது?",
    },
    {
      id: 8,
      title: "மக்கள் தலைவர்கள் கருத்துக்கணிப்பு",
      description: "நீங்கள் அதிகம் விரும்பும் தலைவர்கள் யார் யார்?",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in duration-700">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <ClipboardList className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            கருத்துக்கணிப்பு தொகுப்பு
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            கீழே உள்ள எந்த கருத்துக்கணிப்பையும் தேர்வு செய்து உங்கள் கருத்துகளைப் பகிரவும்.
          </p>
        </div>

        {/* Survey Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {surveys.map((survey) => (
            <Card
              key={survey.id}
              className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => router.push(`/${survey.id}`)}
            >
              <div className="flex items-start gap-4 flex-column-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {survey.id}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {survey.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {survey.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/${survey.id}`);
                    }}
                    className="group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:text-white group-hover:border-transparent transition-all"
                  >
                    கருத்துக்கணிப்பை தொடங்கவும்
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;

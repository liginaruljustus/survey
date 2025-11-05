import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface QuestionCardProps {
  number: number;
  question: string;
  children: ReactNode;
}

const QuestionCard = ({ number, question, children }: QuestionCardProps) => {
  return (
    <Card className="p-6 mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
            {number}
          </span>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-card-foreground mb-3">
              {question}
            </h3>
            {children}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default QuestionCard;

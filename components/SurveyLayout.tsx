import { ReactNode } from "react";
import { Progress } from "@/components/ui/progress";

interface SurveyLayoutProps {
  children: ReactNode;
  currentPage: number;
  totalPages: number;
}

const SurveyLayout = ({ children, currentPage, totalPages }: SurveyLayoutProps) => {
  const progressPercentage = (currentPage / totalPages) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex flex-col">
      <header className="w-full py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Survey {currentPage}
            </h1>
          </div>
          {totalPages > 1 && (
            <>
              <span className="text-sm font-medium text-muted-foreground block mb-2">
                Progress: {progressPercentage.toFixed(0)}%
              </span>
              <Progress value={progressPercentage} className="h-2" />
            </>
          )}
        </div>
      </header>

      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default SurveyLayout;

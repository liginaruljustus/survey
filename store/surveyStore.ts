import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SurveySubmission {
  id: string;
  surveyNumber: number;
  question: string;
  answer: string;
  name: string;
  email: string;
  phone: string;
  age: string;
  state: string;
  district: string;
  workDetails: string;
  submittedAt: string;
}

interface SurveyStore {
  submissions: SurveySubmission[];
  addSubmission: (
    submission: Omit<SurveySubmission, "id" | "submittedAt">
  ) => void;
  updateSubmission: (id: string, submission: Partial<SurveySubmission>) => void;
  deleteSubmission: (id: string) => void;
  getSubmissionsBySurvey: (surveyNumber: number) => SurveySubmission[];
}

export const useSurveyStore = create<SurveyStore>()(
  persist(
    (set, get) => ({
      submissions: [],

      addSubmission: (submission) =>
        set((state) => ({
          submissions: [
            ...state.submissions,
            {
              ...submission,
              id: crypto.randomUUID(),
              submittedAt: new Date().toISOString(),
            },
          ],
        })),

      updateSubmission: (id, updatedData) =>
        set((state) => ({
          submissions: state.submissions.map((sub) =>
            sub.id === id ? { ...sub, ...updatedData } : sub
          ),
        })),

      deleteSubmission: (id) =>
        set((state) => ({
          submissions: state.submissions.filter((sub) => sub.id !== id),
        })),

      getSubmissionsBySurvey: (surveyNumber) =>
        get().submissions.filter((sub) => sub.surveyNumber === surveyNumber),
    }),
    {
      name: "survey-storage",
    }
  )
);

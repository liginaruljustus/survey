interface Submission {
  surveyNumber: number;
  question: string;
  answer: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  district: string;
}

interface SurveyStore {
  submissions: Submission[];
  addSubmission: (submission: Submission) => void;
}

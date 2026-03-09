
export type Department = 'CSE' | 'ECE' | 'Mechanical' | 'Civil' | 'Electrical' | 'IT' | 'Data Science';

export type JobStatus = 'Applied' | 'Interviewing' | 'Offered' | 'Rejected';

export interface QuestionWithAnswer {
  question: string;
  answer: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  department: Department;
  joinedAt: string;
  college?: string;
}

export interface JobRole {
  id: string;
  title: string;
  department: Department;
  description: string;
  salaryRange: string;
}

export interface RoadmapStep {
  title: string;
  topics: string[];
  resources: string[];
}

export interface TestCase {
  input: any[];
  expected: any;
}

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  description: string;
  solution?: string;
  isSolvedExample?: boolean;
  testCases?: TestCase[];
  starterCode?: string;
  functionName?: string;
}

export interface AptitudeTopic {
  id: string;
  title: string;
  category: 'QAR' | 'VACR';
  description: string;
}

export interface AptitudeQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  topCompanies: string[];
}

export interface HiringRound {
  title: string;
  description: string;
  practice: { label: string; url: string }[];
  resources: { label: string; url: string }[];
}

export interface CompanyPlacementInfo {
  companyName: string;
  hiringRounds: HiringRound[];
  commonDSA: string[];
  interviewQuestions: QuestionWithAnswer[];
  technicalQuestions: QuestionWithAnswer[];
  interviewTips: string[];
  avgPackage: string;
}

export interface JobApplication {
  id: string;
  title: string;
  company: string;
  status: JobStatus;
  notes: string;
  appliedAt: string;
  externalUrl?: string;
}

export interface ProgressState {
  completedRoadmapSteps: string[];
  completedDSAProblems: string[];
  completedExams: string[];
  trackedJobs: JobApplication[];
  lastVisited: string;
  completedAcademyModules: string[];
  completedAptitudeTopics: string[];
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  links: string;
  college: string;
  cgpa: string;
  gradYear: string;
  skills: string;
  projectTitle: string;
  projectDesc: string;
  experienceRole: string;
  experienceCompany: string;
  experienceDesc: string;
  achievements: string;
}

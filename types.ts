export enum AppState {
  WELCOME = 'WELCOME',
  LOADING_QUESTIONS = 'LOADING_QUESTIONS',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  REPORT = 'REPORT',
  ERROR = 'ERROR'
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice'
}

export interface Question {
  id: number;
  text: string;
  type: QuestionType;
  options?: string[];
}

export interface Answer {
  questionId: number;
  questionText: string;
  response: string;
}

export interface PersonalityReport {
  markdown: string;
}
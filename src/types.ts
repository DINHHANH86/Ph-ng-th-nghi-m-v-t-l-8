export interface Experiment {
  experiment_id: string;
  book_name: string;
  book_series: string;
  grade: number;
  chapter_number: string;
  chapter_title: string;
  lesson_number: string;
  lesson_title: string;
  experiment_title: string;
  printed_page: string;
  pdf_page: string;
  image_icon: string;
  experiment_goal: string;
  preparation_items: string;
  apparatus: string[];
  materials: string[];
  initial_setup: string;
  ordered_steps: string[];
  variables_that_student_can_change: string;
  variables_that_must_remain_fixed: string;
  measurement_tools: string;
  measurement_units: string;
  observation_requirements: string;
  data_table: string;
  expected_phenomena: string;
  questions_from_textbook: string;
  conclusion_supported_by_experiment: string;
  safety_notes: string;
  source_verification_status: 'verified' | 'unverified' | 'locked';
}

export interface GeneratorConfig {
  purpose: string;
  mode: string;
  visualStyle: string;
  audio: string[];
  supportLevel: string;
  platform: string;
  aiTarget: string;
}

export interface SavedPrompt {
  id: string;
  title: string;
  text: string;
  expId: string;
  score: number;
  date: string;
  config?: GeneratorConfig;
  experimentTitle: string;
  bookSeries: string;
  simCode?: string;
}

export interface ValidationCriterion {
  score: number;
  max: number;
  comment: string;
}

export interface ValidationReport {
  totalScore: number;
  passed: boolean;
  criteriaScores: {
    textbookAdherence: ValidationCriterion;
    physicsAccuracy: ValidationCriterion;
    apparatusAndSteps: ValidationCriterion;
    interactionLogic: ValidationCriterion;
    visualSound: ValidationCriterion;
    gradeAppropriateness: ValidationCriterion;
    safetyWarning: ValidationCriterion;
  };
  summaryNote: string;
  recommendations: string[];
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export type ScreenType =
  | 'home'
  | 'library'
  | 'experiments'
  | 'generator'
  | 'result'
  | 'validation'
  | 'saved'
  | 'simulator';

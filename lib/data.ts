// Types
export type Hospital = "IJH" | "EWH" | "SCH";
export type VisitType = "Baseline" | "F/U";
export type StatusFilter = "All" | "In Progress" | "Completed";

export interface Subject {
  id: string;
  name: string;
  hospital: Hospital;
  visitType: VisitType;
  visitTime: string;
  checkedItems: string[];
}

// Checklist items based on visit type
export const BASELINE_CHECKLIST = ["T", "P", "I", "S", "E", "2D", "3D", "cm", "SC", "EN"];
export const FOLLOWUP_CHECKLIST = ["T", "P", "I", "E", "2D", "cm"];

export function getChecklistForVisitType(visitType: VisitType): string[] {
  return visitType === "Baseline" ? BASELINE_CHECKLIST : FOLLOWUP_CHECKLIST;
}

// Hospital theme colors
export const HOSPITAL_THEMES: Record<Hospital, { primary: string; bg: string; border: string; text: string; lightBg: string }> = {
  IJH: {
    primary: "bg-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950",
    border: "border-blue-600",
    text: "text-blue-600 dark:text-blue-400",
    lightBg: "bg-blue-100 dark:bg-blue-900",
  },
  EWH: {
    primary: "bg-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950",
    border: "border-emerald-600",
    text: "text-emerald-600 dark:text-emerald-400",
    lightBg: "bg-emerald-100 dark:bg-emerald-900",
  },
  SCH: {
    primary: "bg-red-600",
    bg: "bg-red-50 dark:bg-red-950",
    border: "border-red-600",
    text: "text-red-600 dark:text-red-400",
    lightBg: "bg-red-100 dark:bg-red-900",
  },
};

// Mock data for subjects
export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: "1",
    name: "김철수",
    hospital: "IJH",
    visitType: "Baseline",
    visitTime: "09:00",
    checkedItems: ["T", "P"],
  },
  {
    id: "2",
    name: "이영희",
    hospital: "IJH",
    visitType: "F/U",
    visitTime: "10:30",
    checkedItems: ["T", "P", "I", "E", "2D", "cm"],
  },
  {
    id: "3",
    name: "박지훈",
    hospital: "IJH",
    visitType: "Baseline",
    visitTime: "11:00",
    checkedItems: [],
  },
  {
    id: "4",
    name: "박민수",
    hospital: "EWH",
    visitType: "Baseline",
    visitTime: "09:30",
    checkedItems: ["T", "P", "I", "S", "E"],
  },
  {
    id: "5",
    name: "정수연",
    hospital: "EWH",
    visitType: "F/U",
    visitTime: "14:00",
    checkedItems: ["T"],
  },
  {
    id: "6",
    name: "최지은",
    hospital: "SCH",
    visitType: "F/U",
    visitTime: "13:00",
    checkedItems: ["T", "P", "I"],
  },
  {
    id: "7",
    name: "한승우",
    hospital: "SCH",
    visitType: "Baseline",
    visitTime: "15:30",
    checkedItems: ["T", "P", "I", "S", "E", "2D", "3D", "cm", "SC", "EN"],
  },
];

// Calculate progress
export function calculateProgress(subject: Subject): number {
  const checklist = getChecklistForVisitType(subject.visitType);
  return Math.round((subject.checkedItems.length / checklist.length) * 100);
}

// Check if subject is completed
export function isCompleted(subject: Subject): boolean {
  const checklist = getChecklistForVisitType(subject.visitType);
  return subject.checkedItems.length === checklist.length;
}

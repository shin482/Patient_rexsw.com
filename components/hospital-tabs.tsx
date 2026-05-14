"use client";

import { Hospital, HOSPITAL_THEMES } from "@/lib/data";
import { cn } from "@/lib/utils";

interface HospitalTabsProps {
  selectedHospital: Hospital;
  onSelectHospital: (hospital: Hospital) => void;
  subjectCounts: Record<Hospital, number>;
}

const hospitals: Hospital[] = ["IJH", "EWH", "SCH"];

const hospitalNames: Record<Hospital, string> = {
  IJH: "IJH",
  EWH: "EWH",
  SCH: "SCH",
};

export function HospitalTabs({
  selectedHospital,
  onSelectHospital,
  subjectCounts,
}: HospitalTabsProps) {
  return (
    <div className="flex gap-2">
      {hospitals.map((hospital) => {
        const isSelected = selectedHospital === hospital;
        const theme = HOSPITAL_THEMES[hospital];
        
        return (
          <button
            key={hospital}
            onClick={() => onSelectHospital(hospital)}
            className={cn(
              "relative flex items-center gap-2 rounded-lg px-6 py-3 font-medium transition-all duration-200",
              "hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2",
              isSelected
                ? cn(theme.primary, "text-white shadow-lg")
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            <span className="text-lg">{hospitalNames[hospital]}</span>
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                isSelected
                  ? "bg-white/20 text-white"
                  : "bg-background text-foreground"
              )}
            >
              {subjectCounts[hospital]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

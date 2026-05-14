"use client";

import { Clock, User, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Subject,
  HOSPITAL_THEMES,
  calculateProgress,
  isCompleted,
  getChecklistForVisitType,
} from "@/lib/data";
import { cn } from "@/lib/utils";

interface SubjectCardProps {
  subject: Subject;
  isSelected: boolean;
  onClick: () => void;
}

export function SubjectCard({ subject, isSelected, onClick }: SubjectCardProps) {
  const theme = HOSPITAL_THEMES[subject.hospital];
  const progress = calculateProgress(subject);
  const completed = isCompleted(subject);
  const checklist = getChecklistForVisitType(subject.visitType);

  return (
    <Card
      onClick={onClick}
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-md",
        isSelected && cn("ring-2", theme.border),
        completed && "opacity-75"
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full",
                theme.lightBg
              )}
            >
              <User className={cn("h-6 w-6", theme.text)} />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{subject.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge
                  variant={subject.visitType === "Baseline" ? "default" : "secondary"}
                  className={cn(
                    subject.visitType === "Baseline"
                      ? theme.primary
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {subject.visitType}
                </Badge>
                {completed && (
                  <Badge className="bg-emerald-600 text-white">
                    Completed
                  </Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{subject.visitTime}</span>
            </div>
            <ChevronRight className={cn(
              "h-5 w-5 transition-transform",
              isSelected ? "rotate-90" : "",
              theme.text
            )} />
          </div>
        </div>
        
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">진행률</span>
            <span className={cn("font-medium", theme.text)}>
              {subject.checkedItems.length}/{checklist.length} ({progress}%)
            </span>
          </div>
          <Progress 
            value={progress} 
            className={cn("h-2", completed && "bg-emerald-100 dark:bg-emerald-900")}
          />
        </div>
      </CardContent>
    </Card>
  );
}

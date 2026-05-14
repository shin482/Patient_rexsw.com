"use client";

import { Check, User, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Subject,
  HOSPITAL_THEMES,
  getChecklistForVisitType,
  calculateProgress,
  isCompleted,
} from "@/lib/data";
import { cn } from "@/lib/utils";

interface ChecklistPanelProps {
  subject: Subject;
  onToggleItem: (subjectId: string, item: string) => void;
  onClose: () => void;
}

export function ChecklistPanel({
  subject,
  onToggleItem,
  onClose,
}: ChecklistPanelProps) {
  const theme = HOSPITAL_THEMES[subject.hospital];
  const checklist = getChecklistForVisitType(subject.visitType);
  const progress = calculateProgress(subject);
  const completed = isCompleted(subject);

  return (
    <Card className={cn("sticky top-4", theme.bg)}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-full",
                theme.primary
              )}
            >
              <User className="h-7 w-7 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl">{subject.name}</CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge
                  className={cn(
                    subject.visitType === "Baseline"
                      ? theme.primary
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {subject.visitType}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {subject.visitTime}
                </span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">진행률</span>
            <span className={cn("text-lg font-bold", theme.text)}>
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-3" />
          {completed && (
            <div className="flex items-center gap-2 pt-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600">
                <Check className="h-4 w-4 text-white" />
              </div>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                모든 항목 완료!
              </span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <h4 className="mb-4 font-semibold text-foreground">체크리스트</h4>
        <div className="space-y-3">
          {checklist.map((item) => {
            const isChecked = subject.checkedItems.includes(item);
            
            return (
              <label
                key={item}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-all duration-200",
                  "hover:shadow-sm",
                  isChecked
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50"
                    : "border-border bg-card hover:bg-muted/50"
                )}
              >
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() => onToggleItem(subject.id, item)}
                  className="h-6 w-6"
                />
                <span
                  className={cn(
                    "text-lg font-medium transition-all",
                    isChecked
                      ? "text-emerald-600 line-through dark:text-emerald-400"
                      : "text-foreground"
                  )}
                >
                  {item}
                </span>
                {isChecked && (
                  <Check className="ml-auto h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                )}
              </label>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

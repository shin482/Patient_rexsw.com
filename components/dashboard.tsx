"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/header";
import { HospitalTabs } from "@/components/hospital-tabs";
import { SearchFilter } from "@/components/search-filter";
import { SubjectCard } from "@/components/subject-card";
import { ChecklistPanel } from "@/components/checklist-panel";
import {
  Hospital,
  Subject,
  StatusFilter,
  INITIAL_SUBJECTS,
  isCompleted,
} from "@/lib/data";
import { Users } from "lucide-react";

export function Dashboard() {
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [selectedHospital, setSelectedHospital] = useState<Hospital>("IJH");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

  // Count subjects per hospital
  const subjectCounts = useMemo(() => {
    return {
      IJH: subjects.filter((s) => s.hospital === "IJH").length,
      EWH: subjects.filter((s) => s.hospital === "EWH").length,
      SCH: subjects.filter((s) => s.hospital === "SCH").length,
    };
  }, [subjects]);

  // Filter subjects
  const filteredSubjects = useMemo(() => {
    return subjects.filter((subject) => {
      // Hospital filter
      if (subject.hospital !== selectedHospital) return false;

      // Search filter
      if (searchQuery && !subject.name.includes(searchQuery)) return false;

      // Status filter
      if (statusFilter === "Completed" && !isCompleted(subject)) return false;
      if (statusFilter === "In Progress" && isCompleted(subject)) return false;

      return true;
    });
  }, [subjects, selectedHospital, searchQuery, statusFilter]);

  // Get selected subject
  const selectedSubject = useMemo(() => {
    return subjects.find((s) => s.id === selectedSubjectId) || null;
  }, [subjects, selectedSubjectId]);

  // Toggle checklist item
  const handleToggleItem = (subjectId: string, item: string) => {
    setSubjects((prev) =>
      prev.map((subject) => {
        if (subject.id !== subjectId) return subject;

        const isChecked = subject.checkedItems.includes(item);
        const newCheckedItems = isChecked
          ? subject.checkedItems.filter((i) => i !== item)
          : [...subject.checkedItems, item];

        return { ...subject, checkedItems: newCheckedItems };
      })
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Hospital Tabs */}
        <div className="mb-6">
          <HospitalTabs
            selectedHospital={selectedHospital}
            onSelectHospital={setSelectedHospital}
            subjectCounts={subjectCounts}
          />
        </div>

        {/* Search and Filter */}
        <div className="mb-6">
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Subject List */}
          <div className={selectedSubject ? "lg:col-span-3" : "lg:col-span-5"}>
            <div className="mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-semibold text-foreground">
                오늘 방문 대상자
              </h2>
              <span className="rounded-full bg-muted px-2 py-0.5 text-sm text-muted-foreground">
                {filteredSubjects.length}명
              </span>
            </div>

            {filteredSubjects.length === 0 ? (
              <div className="flex h-48 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30">
                <Users className="mb-2 h-10 w-10 text-muted-foreground" />
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "검색 결과가 없습니다"
                    : "오늘 방문 예정 대상자가 없습니다"}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {filteredSubjects.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    isSelected={selectedSubjectId === subject.id}
                    onClick={() =>
                      setSelectedSubjectId(
                        selectedSubjectId === subject.id ? null : subject.id
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {/* Checklist Panel */}
          {selectedSubject && (
            <div className="lg:col-span-2">
              <ChecklistPanel
                subject={selectedSubject}
                onToggleItem={handleToggleItem}
                onClose={() => setSelectedSubjectId(null)}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

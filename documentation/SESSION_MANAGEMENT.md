# Session Management System Architecture

## Overview
The INNOTECH Repetition Center Session Management module governs every individual repetition session conducted across home, center, and online modes. It guarantees complete traceability, pedagogical accountability, and parent verification for every session delivered.

---

## Session Data Structure (`SessionRecord` / `RepetitionSession`)
Every session contains the following structured attributes:

```typescript
export interface SessionRecord {
  id: number;
  repetitionId: number;
  date: string;              // ISO format YYYY-MM-DD
  startTime: string;         // e.g., "16:00"
  endTime: string;           // e.g., "18:00"
  learnerId?: number;
  learnerName: string;
  subject: string;
  tutorId: number;
  tutorName: string;
  mode: 'Physical' | 'Online';
  locationOrMeetingLink: string;
  attendance: 'Present' | 'Absent' | 'Late' | 'Excused' | 'Cancelled' | 'Rescheduled';
  topicCovered: string;
  notes: string;
  homeworkAssigned: string;
  documents?: { title: string; url: string }[];
  paymentStatus: 'Paid' | 'Pending' | 'Waived';
  verifiedByParent?: boolean;
}
```

---

## Session Categories & Filter Views
Sessions are filtered across 4 operational states:
1. **Today's Sessions**: Filtered dynamically by current date (`sessionDate === today`).
2. **Upcoming Sessions**: Future sessions scheduled within active master schedules.
3. **Completed Sessions**: Sessions that have taken place and hold attendance records, topics covered, and homework logs.
4. **Cancelled Sessions**: Sessions cancelled or rescheduled due to tutor/learner conflicts or holidays.

---

## Workflow Lifecycle
1. **Schedule Generation**: Generated automatically from Master Schedules or created manually by Admin.
2. **Session Execution**: Tutor conducts session physically or via online meeting link.
3. **Log Submission**: Tutor records attendance status, topic covered, exercises done, homework assigned, and pedagogical notes.
4. **Parent Verification**: Account owner (Parent/Tutor) reviews session log in Parent Portal and clicks "Verify Attendance".

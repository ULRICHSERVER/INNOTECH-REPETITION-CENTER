# Master Timetable & Conflict Prevention System

## Overview
The INNOTECH Repetition Center scheduling module allows administrators and tutors to establish recurring timetables while automatically detecting and preventing scheduling conflicts across four critical dimensions.

---

## Recurrence Modes
Master Schedules support four flexible timing patterns:
1. **Daily**: Sessions recur every calendar day.
2. **Weekly**: Sessions recur on specified days of the week (e.g., Monday, Wednesday, Friday).
3. **Monthly**: Sessions recur on fixed days of the month (e.g., 1st and 15th of each month).
4. **Custom Recurrence**: Configurable date-range recurrence schedules for intensive revision camps or holiday repetitions.

---

## Required Timetable Fields
- **Days**: Active days of the week.
- **Hours / Time Slots**: Start time and End time (e.g., `16:00 - 18:00`).
- **Tutor**: Assigned certified tutor.
- **Room**: Physical room (e.g., `Room 204`) or Online Link (e.g., `Google Meet / Zoom`).
- **Frequency**: Session frequency (e.g., `3 sessions / week`).
- **Duration**: Duration per session (e.g., `2 Hours`).
- **Start Date & End Date**: Effective validity range of the master schedule.

---

## Conflict Prevention Engine (`/api/schedules/check-conflict`)
The conflict engine evaluates scheduling data in real time against existing schedules and active group allocations:

1. **Tutor Conflict**: Prevents a tutor from being double-booked for overlapping time slots.
2. **Room Conflict**: Prevents two physical groups from occupying the same room concurrently.
3. **Learner Conflict**: Prevents a learner from being scheduled in two different repetition sessions simultaneously.
4. **Group Capacity Conflict**: Ensures group enrollment does not exceed maximum seating capacity (e.g., 8 seats for Small Group).

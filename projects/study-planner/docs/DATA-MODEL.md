# Data Model

The planner stores three collections:

- Subjects: id and name.
- Tasks: id, title, subjectId, date, priority, notes, completed and createdAt.
- Schedule: id, day, time and subject.

All collections are stored in LocalStorage under `abdiStudyPlanner`.

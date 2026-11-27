# Domain Model

```
Node
- id
- name
- [Tag]
- [Asset]

Asset: Node
| Note
| Link
| Image
| File
| Folder

Signal: Node
- values(from, until): [{date, value}]

Objective: Signal
- driver: Person
- status(): Status

Status
| Unknown
| SeverelyLacking
| Lacking
| Acceptable
| Achieved
| OverAchieved
| SlowlImproving
| Improving
| QuicklyImproving

Goal: Objective
- requirements: [Objective]
- contributors: [Objective]
- progressor: [Objective]

Target: Objective
- Signal
- achieved
- lacking

Metric: Signal
- Rythm
- measure(value, date)

Task: Objective
- start: ?Date
- due: ?Date

Project: Task
- requirements: [Task]

Action: Task
- dependencies: [Task]

Habit: Objective
- Rythm
- template: Task
- [Task]
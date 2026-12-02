---
schema: 1
type: note
name: "Weekly delivery review"
tagline: "Separate tasks completed during a week from work still due at its close."
author: bulldo-gs
categories: [project-management]
plugins:
  - id: obsidian-tasks-plugin
    name: Tasks
    version: "8.7.0"
files:
  - path: Weekly review.md
    type: note
  - path: BDGS Delivery register.md
    type: note
  - path: Monday report closeout.md
    type: note
  - path: Templates/Weekly report release.md
    type: note
---

# Weekly delivery review

Open [[Weekly review]] and predict which printer proof carried into the second week. Use the ID next to each job to trace it back to [[BDGS Delivery register]].

To change the register from a spreadsheet, [get the CSV and Apps Script function](https://bulldo.gs/demos/weekly-delivery-review/). Keep the two date columns as ISO text for the simple range formula. For real date cells A and B still hold the ID and title, and C and D hold dates. Use the formula below and fill down, then paste the three output lines as plain text.

```text
=DELIVERY_NOTE({A2,B2,TEXT(C2,"yyyy-mm-dd"),IF(D2="","",TEXT(D2,"yyyy-mm-dd"))})
```

Each checklist entry has a stable job ID. The four query blocks compare dates inside this folder. Use the included answer table to check the result in a plain Markdown reader.

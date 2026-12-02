# Weekly delivery review for Obsidian and Google Sheets

At Friday's review, two printer proofs share the same due date and title. One made the first handoff. The other shipped the following week. See which one still belonged on the list at each cutoff.

Open **Weekly review.md** in Obsidian. With the community Tasks plugin enabled, four queries recalculate directly from **BDGS Delivery register.md**. A plain Markdown reader can use the tables and work through the same exercise. This sample has three fictional jobs.

To bring a spreadsheet into the review, import **register.csv** into Google Sheets. Keep the displayed due and completion dates in YYYY-MM-DD format. Paste **sheets-to-note.gs** into Extensions → Apps Script in that spreadsheet. Use the row formula in **hub.md**, fill it down for the three jobs, and paste the three output cells as plain text beneath the heading in the register. For date columns stored as ISO text, the one-row formula is `=DELIVERY_NOTE(A2:D2)`. A range such as `=DELIVERY_NOTE(A2:D4)` returns the complete register in one cell and checks for duplicate IDs across that range. The function receives only the supplied values.

[Printable instructions and downloadable kit](https://bulldo.gs/demos/weekly-delivery-review/) · [Obsidian Tasks query examples](https://publish.obsidian.md/tasks/Queries/Examples)

[Open two client dashboards with identically named Goals notes](https://bulldo.gs/demos/weekly-delivery-review/#client-goals). Download and extract the project folders to keep both link targets with the register.

[Try a late maintenance inspection in Obsidian Tasks](https://bulldo.gs/demos/weekly-delivery-review/#maintenance). A Sheets register creates four task lines. Complete them to compare a fixed inspection day with service due one week after the last visit.

## Is Monday’s number ready to report?

A sale appeared on Sunday, but one desk has certified only the previous week. [Compare the 08:50 and 09:05 decisions](Monday%20report%20closeout.md), try the partner worksheet, then use the [Obsidian release-note template](Templates/Weekly%20report%20release.md) to record a separate decision for your next report.

[Check the producer counts against the reviewer’s tab in n8n](Monday%20report%20closeout.md#check-the-source-and-the-release-decision-in-n8n). The included workflow reads the two public practice ranges and keeps a held count separate from a verified zero.

[Download the two-tab workflow JSON](https://github.com/bulldo-gs/obsidian-weekly-delivery-review/releases/download/two-tab-report-v1/two-tab-report.json) and choose **Import from File** in a blank n8n workflow.

# Why Monday’s combined sales figure waited

Two desks supply accepted sales for the week of November 23–29, 2026. All times below are in Toronto. The planned send was Monday at 09:00.

| Decision reviewed at | Harbor | Pine | What the coordinator can say |
| --- | --- | --- | --- |
| 08:50 | Latest sale Sunday 16:45. Owner has closed only through November 22. | Closed through November 29. Zero explicitly confirmed at 08:20. | Pine had zero accepted sales. Hold the combined report. |
| 09:05 | Correction issued 08:55, covering November 29 with 14 accepted sales. | Same confirmed zero. | Both inputs now cover the week. Combined accepted sales: 14. |

The decision at 09:05 did not send the report. Record an actual delivery time only after sending it. A blank count, an import error or a zero without the owner’s declaration should keep the combined report on hold.

[Open the Google Sheets and downloadable workbook exercise](https://bulldo.gs/field-notes/email-weekly-google-sheets-report/?utm_source=github&utm_medium=repository&utm_campaign=weekly_closeout) and compare its initial and corrected decisions. Use the [weekly report release template](Templates/Weekly%20report%20release.md) for your own decision. With Obsidian’s core Templates feature, select `Templates` as the template-folder location and run **Templates: Insert template** in a fresh note. A plain Markdown editor can duplicate the file instead.

## Check the source and the release decision in n8n

Download **two-tab-report.json** from the [workflow release](https://github.com/bulldo-gs/obsidian-weekly-delivery-review/releases/tag/two-tab-report-v1). In a blank n8n workflow, select **Import from File** and execute it. The two HTTP Request steps read specific ranges of the public fictional Google workbook. The last step joins the producer and report decisions by source ID.

| Desk | Producer count | Reviewer outcome | Publishable count |
| --- | ---: | --- | ---: |
| Harbor | 12 | Previous week still showing | Held |
| Pine | 0 | Ready | 0 |

To test the check, point both reads at the producer range. The review branch lacks its required header and the run stops before returning a decision. Reimport the original workflow to restore the two reads. Record the accepted decision and review time in your Obsidian note. For private Sheets, supply your own authorized Google Sheets reader for each tab and keep the workbook restricted. [Walk through both tab reads](https://bulldo.gs/demos/sheets-batch-notice/?via=github_tab_review#two-tab-report)

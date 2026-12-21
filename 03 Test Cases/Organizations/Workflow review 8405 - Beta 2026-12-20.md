# Organization and workflow review · [#8405](https://github.com/showpass/showpass-frontend/pull/8405)

Beta, December 20, 2026 · Organizer Tester · visible in-app browser · observed by 11:44 CST · deployed revision unknown. Frontend develop includes 766567c736. Backend source reviewed with companion #12995. QA Lead approved read-only plan 1 and conditional plan 2 for separate decisions and checkout only with explicit authorization.

## Setup

Start in Organization for Workflow Approvals (Child) 2331. Switch via the bottom-left avatar to Organization for Workflow Approvals 2332. The earlier Organization For System Gateway Payment Intent had no connected children or workflows. Use only the named parent and child.

<a id="tc-01"></a>
## TC-01 · Pending and historical decisions

1. From Operations → Workflows → [TA Workflow 82](https://beta.showpass.com/manage/operations/workflows/82/), check All submitted. Expect history alongside pending requests. The first 25 rows included all three statuses. Filters → Submission status → Pending Review showed 25 pending rows, all for the named child.
2. Open [346](https://beta.showpass.com/manage/operations/workflows/82/submissions/346/). Expect Round 1 denial to remain visible without filling the new approval slot. Observed 0 of 1 with Approve and Deny. Opened both dialogs and cancelled. Approval warns it cannot be undone. Denial offers a reason field. [343](https://beta.showpass.com/manage/operations/workflows/82/submissions/343/) also showed 0 of 1 and a prior denial.
3. [345](https://beta.showpass.com/manage/operations/workflows/82/submissions/345/) showed Denied, 0 of 1. [344](https://beta.showpass.com/manage/operations/workflows/82/submissions/344/) showed Approved, 1 of 1 and Published. Neither offered a new decision.

<a id="tc-02"></a>
## TC-02 · Permissions and registrations

The parent reviewer could open the child detail drawer. Support contact, organization owners and payout sections appeared. Payout was not configured and routed through the parent. After switching back to the child, Workflows showed an empty workflow list and the parent submission was no longer displayed. A restricted employee in the same parent was unavailable. No sensitive screenshots or contact details retained.

[Suborganizations](https://beta.showpass.com/manage/organization/suborganizations/) contained only the enabled child with 25 upcoming events. No pending organization registration was available. The directory registration decision is separate from a workflow decision. The older /review/ index returned to the directory.

<a id="tc-03"></a>
## TC-03 · Fees

Open Tickets and pricing on 346 and 344. Select the customer total for each ticket on 346. Compare against [344's published event](https://beta.showpass.com/ta-workflow-fde8f032-f530-4531-ac42-b43b481b97f1/) from Event → Preview event → Buy tickets. Expect base and customer fees to match before applicable taxes. Both submission tables agreed. The public picker deferred tax until checkout.

| Ticket | Base | Showpass | Processing | Before tax on public picker | Tax in review | Customer total | Organizer absorbs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Workflow standard | $12.50 | $6.00 | $2.64 | $21.14 | $2.26 | $23.40 | $3.94 |
| Workflow premium | $27.50 | $7.14 | $4.08 | $38.72 | $2.99 | $41.71 | $5.43 |

## Supporting tests

108 local Jest tests passed across 12 suites, including review state, role eligibility, denial history, dialogs, pricing display and unavailable pricing. Mocked tests do not establish live permission enforcement or email delivery.

## Results

| Check | Result |
| --- | --- |
| TC-01 Pending and past workflows | Passed |
| TC-02 Parent and child navigation | Passed |
| TC-02 Restricted staff and pending registration decisions | Blocked by missing roles and registrations |
| TC-03 Fee arithmetic and public pre-tax prices | Passed |
| Card checkout and new workflow decisions | Not run in the read-only phase |

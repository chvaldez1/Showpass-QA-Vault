# Events List widget accessibility

### TC-1: Load more events using only the keyboard

**Title:** Widget - Load more events using only the keyboard

**Description:** A guest can see which button is selected as they move through the embedded Events List and can load more events by pressing Enter.

| Platform | View |
| --- | --- |
| Widget | Desktop |

**Preconditions:**

* Run on **Beta** in a desktop browser with a keyboard, signed out of Showpass.
* Use the Beta host page supplied for the run. It must embed the English Events List with ticket buttons enabled, show six events per page, and have at least seven events available to guests. If the host page or enough events are unavailable, mark setup blocked.

**Tags:** widget, guest-user, events

| Step Action | Data | Expected Result |
| --- | --- | --- |
| Open the test page and count the event cards in the widget. | | Six cards appear. The first card has a **Buy tickets** button, and **Load more events** appears below the list. |
| Press Tab until you reach the first **Buy tickets** button. | | You can see a focus outline around all four sides of the button. |
| Keep pressing Tab until you reach **Load more events**. | | The focus outline moves to **Load more events**. You can see the entire outline inside the widget. |
| With **Load more events** selected, press Enter once. | | More events appear below the original six. Scroll down if needed and record the name on the seventh card. |

## Coverage

The before-and-after accessibility scans and mobile browser runs are covered in [PR #635](https://github.com/showpass/showpass-test-automation/pull/635). This manual desktop case checks what a guest can see and do with a keyboard. Published as [SPT-6118](https://app.qase.io/case/SPT-6118). Execution **Not run**.

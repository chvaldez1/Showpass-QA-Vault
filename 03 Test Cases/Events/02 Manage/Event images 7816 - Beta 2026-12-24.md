# Event images · Beta · December 24, 2026

**Passed for both saved images.** A 99 × 99 PNG could be cropped and previewed, but **Save changes** rejected it. Both original images remained on [QA Event Images 7816 · Draft 652187](https://beta.showpass.com/manage/events/qa-event-images-7816/basic-info/). After saving valid replacements, I reopened the draft and matched both manual crops to their previews.

**Quick QA** · [Frontend PR 7816](https://github.com/showpass/showpass-frontend/pull/7816) · Visible Codex browser · Beta Organizer Dashboard · **1859-qa-cad** · Times below are Toronto time (EST). Beta’s deployed revision was unverified.

**Plan 3** — Release Engineer reviewed and the independent QA Lead approved the original plan, file retention and the added save checks. Use a dedicated draft, compare both saved originals after each invalid attempt, then save and reopen two deliberately different crops. Retain the draft and files. No publication or sales.

<a id="tc-01"></a>
### TC-01 · Establish distinct originals · Passed

1. In **Build → Events → All events → Draft**, search for **7816**. No matching draft existed, so I created **QA Event Images 7816** as a single event at CN Tower, Toronto, January 4–5, 2027. I used **Basic info → Banner Image** and **Square Image**, then **Select media → Upload → Choose File → Finish Cropping**. I saved both together.
   **Expected** — Two different pictures identify the fields independently. **Actual** — At 9:49:41 AM the Dashboard reported “Event updated successfully.” After reload, the banner showed the red concert lights from `quick/concert-3.jpg` and the square showed the green stadium field from `quick/soccer-fields.jpg`. At 9:50:05 AM both thumbnails had loaded.

<a id="tc-02"></a>
### TC-02 · Undersized upload leaves the saved originals intact · Passed

1. Use **×** beside just one preview to reveal the picker. Through **Upload → Choose File**, select `qa-event-images-7816-pumpkin-99x99.png`, then **Finish Cropping**. Repeat separately for the other field after checking the saved result.
   **Expected** — The invalid file cannot replace a saved original. **Actual** — The picker accepted the 99 × 99 source without an immediate warning. The editor enlarged it to a 200 × 100 banner or a 100 × 100 square. The other field kept its original preview.
2. Select **Save changes**. After rejection, use **Back → Discard** to leave the unsaved form. Reopen **All events → Draft → QA Event Images 7816 → Edit**.
   **Expected** — A size error prevents the save. Both original files and pictures remain. **Actual** — The editor kept the invalid preview until I discarded the unsaved edit. Reopening and reloading showed both original files below. I didn’t capture a message on the first banner attempt. After checking the original was intact, I selected the same PNG from **Recent Uploads** and captured the banner error.

| Field | Save response | Original after reopening |
| --- | --- | --- |
| Banner Image | 9:54:25 AM · “Image Banner: Please use an image that is at least 1000 x 500 pixels.” | Concert lights · `719222f4-74e.jpg` |
| Square Image | 9:53:33 AM · “Image: Please use an image that is at least 500 x 500 pixels.” | Soccer field · `771dd8ff-6fe.jpg` |

<a id="tc-03"></a>
### TC-03 · Save two intentional crops and reopen · Passed

1. Use the same picker to replace the banner with `quick/halloween-2.jpg` (4896 × 2754) and the square with `quick/racing.jpg` (1920 × 1280). Tighten the banner around the winking pumpkin on the right. Move the square right to center the green car and include its full rear wing. Select **Finish Cropping** for each.
   **Expected** — Both previews differ visibly from the initial framing. **Actual** — At 9:55:47 AM the local banner preview (1899 × 949) excluded the left pumpkin. The square (832 × 832) excluded most of the dark car.
2. Select **Save changes** once, wait for completion, then use **Back → Draft → Edit** and reload **Basic info**.
   **Expected** — The saved crops match both previews on the same Event ID. **Actual** — “Event updated successfully” appeared at 9:55:56 AM. At 9:56:11 AM Draft 652187 showed only the winking pumpkin in the banner (`10827afb-360.jpg`) and the green car with its rear wing in the square (`138be9c8-127.jpg`).

**Finish** — The unpublished draft and media uploads remain in Beta. The approved `sips` copy remains at `/private/tmp/qa-event-images-7816-pumpkin-99x99.png`. I rechecked it at 99 × 99 and the untouched source at 512 × 512. Browser screenshots of both errors and the before/after crops are in the run conversation. The browser did not provide local screenshot paths.

**Scope and evidence** — [[03 Test Cases/Events/02 Manage/01 Basic info#SPT-5339: Dashboard - Basic Info - Replace an image and reject unsupported uploads|SPT-5339]] informed the saved-image comparison. The backend’s `Event._sync_images` can fill a missing companion image, so I used two distinct originals. The frontend’s local file check and media picker take different paths in `ImageUploadInput`. The observed minimums above apply to saving through the tested picker. This run covered manual cropping only. There was no confirmed loss of a saved image.

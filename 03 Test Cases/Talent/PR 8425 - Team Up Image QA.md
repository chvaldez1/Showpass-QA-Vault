---
title: PR 8425 - Team Up Image QA
date: 2026-12-17
tags:
  - qa/browser-testing
  - talent
---

# PR 8425 - Team Up Image QA

The no-image Team Up header passed in Beta Website Preview on desktop and at a 390 × 844 mobile web viewport. The red Showpass ticket logo appeared next to the name, and the header behind it was plain white in both views. The fixture remains Draft. Website settings and content were left as found. [PR #8425](https://github.com/showpass/showpass-frontend/pull/8425)

## Saved setup

| Item | Reopened value |
| --- | --- |
| Organization and host Event | FAN EXPO Cleveland, host Event 643960 |
| Draft schedule Event | QA Team Up - No Image, Event 651754 |
| Schedule and location | March 13, 2027, 1:00–1:30 p.m. Eastern, Huntington Convention Center of Cleveland |
| Talent appearances | Mark Hamill and Hayden Christensen, both existing Cleveland appearances with visible roster portraits |
| Square Image | Empty in Basic info after the participant links were saved |
| Experiences | Empty. The Preview rendered the header without an Experience. |

[Draft Event Basic info](https://beta.showpass.com/manage/events/qa-team-up-no-image/basic-info/) · [Saved Team Up](https://beta.showpass.com/manage/talent/appearances/team-ups/651754/) · [Tested Beta Website Preview](https://beta.showpass.com/site/fanexpocleveland/celebrities/qa-team-up-no-image/?preview=true)

The first Event submission stopped at the category validation. After choosing **Fairs & Festivals**, the submission created the single Draft. The participant save displayed **Team-up saved**. A reload verified both names and Draft status.

## TC-01 Team Up without artwork

1. Open **Websites** in the FAN EXPO Cleveland Beta Dashboard. Choose **Edit pages** for FAN EXPO Cleveland and select **Preview website**. In the website menu, select **Shop → Photo Ops & Autographs**. Under **Team Ups**, open **QA Team Up - No Image**.

   **Expected** The detail header shows the red Showpass ticket logo on white with a plain background.

   **Actual — Passed** The page displayed the **Preview Mode** banner, the draft title, and the red Showpass ticket logo. The header had no image behind it. The Browser screenshot showed the white background, and the header used the Showpass placeholder image.

2. Open the same detail in a 390 × 844 mobile web viewport.

   **Expected** The same placeholder and plain background appear at phone width.

   **Actual — Passed** The red logo appeared beside the title and the header stayed plain white in the mobile layout. The Browser’s regular viewport was restored afterward.

## Continuation handoff

In a signed-in FAN EXPO Cleveland Beta Organizer session, open the [saved draft Preview](https://beta.showpass.com/site/fanexpocleveland/celebrities/qa-team-up-no-image/?preview=true) and check the logo and background next to **QA Team Up - No Image**. The Preview banner identifies the draft run. Event **651754** already has the two participant links and an empty Square Image. Leave the fixture Draft for preview-only checks. A public regression run needs an authorized public fixture with an eligible Experience. A solo fallback check needs a separate solo offering with an empty Square Image and a participant portrait.

## Results

| Check and step | Status | Bug | What happened |
| --- | --- | --- | --- |
| [TC-01 desktop Preview](#tc-01-team-up-without-artwork) | Passed | — | Red Showpass logo and plain white header. |
| [TC-01 mobile web Preview](#tc-01-team-up-without-artwork) | Passed | — | Same result at 390 × 844. |
| Public Team Up artwork control | Passed in earlier Beta Browser check | — | The Skywalkers showed its group artwork and blurred backdrop at both widths. |
| Public no-image Team Up detail | Not run | — | The new fixture remains Draft. |
| Solo fallback without an offering image | Not run | — | Mark Hamill’s portrait displayed in the earlier check. That record has its own image. |

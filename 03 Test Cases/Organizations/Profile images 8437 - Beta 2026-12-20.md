# Profile images · [#8437](https://github.com/showpass/showpass-frontend/pull/8437)

**Passed** on 1859-qa-cad · December 20, 2026 · Beta · Organizer Tester · visible in-app browser · final observation by 11:55 CST. Deployed commit unknown. QA Lead approved plan 1 for the existing fallback only, temporary profile image and restoration. The user specified this venue and Authorize.net Logo.jpeg.

<a id="tc-01"></a>
## TC-01 · Profile upload and square crop

1. Open [Organization → Branding → Identity](https://beta.showpass.com/manage/organization/branding/identity/). Expect no custom profile image. Observed Current organization avatar 630fdd5c-314.png, logo 1491c3e9-6fd.png and header 71ec4f6f-dbd.jpg. [Public profile](https://beta.showpass.com/o/1859-qa-cad/) showed the same original avatar and header.
2. Under Profile image open Upload → Choose File. Select the 400 × 400 JPEG, keep the entire square inside the crop, select Finish Cropping and Save. Expect the uploaded image to persist in both places while other assets stay unchanged. Branding configuration saved appeared. After reload, the saved preview, sidebar and public avatar used 7ae72227-fa6.jpg. Both circles were visible. Logo and header filenames matched baseline.

<a id="tc-02"></a>
## TC-02 · Clear and restore

1. On Identity match the middle Close button to the custom avatar preview. Clear it. Expect the legacy preview before saving. Observed 630fdd5c-314.png and both other assets intact.
2. Save, reload, and revisit the public page. Expect the original avatar on both surfaces. Dashboard first rendered no-avatar.jpg while loading, then both surfaces showed the original teal Showpass image 630fdd5c-314.png. Logo and header still matched baseline.

Visual evidence was inspected in the browser conversation. No separate screenshot files were exported. The custom field was cleared. The uploaded file may remain in the media library. No library assets were deleted. Local frontend tests passed 55/55 across five suites.

| Check | Result |
| --- | --- |
| TC-01 Upload, crop, persistence, public and Dashboard display | Passed |
| TC-02 Clear, reload, fallback and unchanged logo and header | Passed |

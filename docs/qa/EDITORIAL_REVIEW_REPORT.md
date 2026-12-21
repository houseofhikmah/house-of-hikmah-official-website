# Editorial review report

Date: 21 December 2026

This report covers the human-centered editorial transformation of the existing House of Hikmah website. The technical architecture was not rebuilt. Public copy was rewritten for ordinary Bengali-speaking visitors. Production transparency remains available, but it is presented as a creative journey rather than an audit packet.

Live site inspected before the rewrite: https://house-of-hikmah-official-website.vercel.app/

Local review after the rewrite: http://127.0.0.1:4173/

## Pages reviewed

- `/`
- `/explore/`
- `/series/`
- `/series/quran-stories/`
- `/series/hadith-stories/`
- `/series/quran-explained/`
- `/series/islamic-months/`
- `/series/islamic-reminders/`
- `/watch/` for all 15 published long videos
- `/watch/` for all 15 published Shorts
- `/shorts/`
- `/library/` and all three published articles
- `/studio/` and both studio notes
- `/our-process/`
- `/editorial-standards/`
- `/corrections/`
- `/about/`
- `/privacy/`
- custom 404
- header, footer, mobile menu, search, filters, breadcrumbs, empty states

Draft series `messages-from-makkah` and `salman-al-farisi` remain unpublished.

## Major language problems identified

1. Many public labels were literal translations: পাঠনোটি, আমাদের স্টুডিওর ভেতর, সম্পাদকীয় মান, সর্বশেষ প্রকাশনা, পর্বের বিবরণ, সংক্ষিপ্ত শিক্ষা.
2. Homepage and supporting pages used technical or catalog language: Visual interpretation, সাহিত্যিক বিশ্লেষণ, বিষয়ভিত্তিক বিন্যাস, স্টুডিও নোট, পাঠযোগ্য শিক্ষাউপকরণ.
3. Several introductions restated titles or began with the same production-style sentence.
4. Source notes and process pages sounded like internal records: “এখানে নতুন কোনো সূত্র যোগ করা হয়নি”, “কাল্পনিক সংশোধন”, “স্থির সাইট”.
5. Category names were descriptive but not natural for ordinary visitors.
6. English videos were not clearly identified for Bengali visitors.

## Before-and-after examples

| Before | After |
| --- | --- |
| গবেষণা। চিন্তা। সৃজনশীলতা। জ্ঞান। | জানার আনন্দে, হিকমাহর সন্ধানে। |
| আমাদের স্টুডিওর ভেতর | নির্মাণের নেপথ্যে |
| সর্বশেষ প্রকাশনা | নতুন যা এসেছে |
| সম্পাদকীয় মান | আমাদের নীতিমালা |
| আমাদের প্রক্রিয়া | যেভাবে আমরা কাজ করি / একটি ভিডিও যেভাবে তৈরি হয় |
| পাঠনোটি | বিস্তারিত পড়ুন |
| সংক্ষিপ্ত শিক্ষা | এক মিনিটের শিক্ষা |
| সহিহ হাদিসের গল্প | হাদিসের আলোকে জীবন |
| কুরআনের বিস্ময় ও ব্যাখ্যা | কুরআনকে জানি |
| হিজরি মাসের ফজিলত ও করণীয় | মাস ও আমল |
| আল্লাহর নিয়ামত — লোহা | লোহা: মহাবিশ্ব থেকে আমাদের শরীরে |
| নিচের সূত্রগুলো ভিডিওর প্রকাশিত বিবরণ থেকে নেওয়া। এখানে নতুন কোনো সূত্র যোগ করা হয়নি। | ভিডিওর সঙ্গে যে সূত্রগুলো জানানো হয়েছে, সেগুলো এখানে রাখা হয়েছে। |

## Content rewritten

- Homepage hero, rails, library invitation, and behind-the-scenes invitation
- Navigation, footer, buttons, search, filters, breadcrumbs, empty states, 404
- All 15 long-video introductions and all 15 Short introductions
- Series titles and overviews for published series
- Three library articles
- Two studio notes
- About, process, editorial standards, corrections, and privacy pages
- Research-note introductions, without adding or removing verified source links
- Creative notes, using only facts already present in published descriptions

Original YouTube titles remain in metadata. Website display titles are used only where a clearer public title does not misrepresent the video. The iron episode is the current example.

English videos keep their original titles. They are labeled `ইংরেজি ভিডিও` and given a Bengali introduction.

## Terminology improvements

Preferred public terms now include:

- ভিডিও খুঁজুন
- ভিডিওটি সম্পর্কে
- বিস্তারিত জানুন
- বিস্তারিত পড়ুন
- পড়ার জায়গা
- নির্মাণের নেপথ্যে
- এক মিনিটের শিক্ষা
- ইউটিউবে দেখুন
- আমাদের নীতিমালা
- ভুল পেলে জানাবেন

Published categories with actual content:

- কুরআনের গল্প
- হাদিসের আলোকে জীবন
- কুরআনকে জানি
- মাস ও আমল
- এক মিনিটের শিক্ষা

Empty categories were not created. `ইতিহাসের পাতায়`, `সাহাবিদের জীবন থেকে`, `মক্কা থেকে বার্তা`, and a separate English Collection series are not shown on the public site because they have no published videos.

## Three editorial passes

### Pass One: Native Bengali language

Public copy was reread for grammar, spelling, sentence flow, and translated compounds. Remaining awkward labels were replaced with contemporary Bangladeshi usage. Headings were kept short enough for the existing layout.

### Pass Two: Human audience

Visitor-facing pages were checked for interest, clarity, and relevance. Audit phrases, production-dashboard language, and repeated openings were removed from public pages. Behind-the-scenes pages now explain why scenes are staged, where sources can be found, and what a visitor can learn.

### Pass Three: Accuracy and authenticity

Quran quotations, Hadith references, historical notes, and source lists were kept within published descriptions and existing research files. No new Hadith numbers, scholarly opinions, team members, awards, affiliations, or production credits were added. YouTube IDs and source URLs were preserved.

## Religious accuracy concerns requiring owner review

1. About Us includes the owner-supplied sentence: “কুরআনের গল্প থেকে সাহাবিদের জীবনী…”. The companion series exists only as a draft and is not published. The sentence describes the range of intended work, not a current catalog. Owner should confirm whether that wording should stay.
2. Iron and bee content include scientific observations from the published descriptions. These remain framed as observation and reflection, not as direct tafsir. Owner should confirm the scientific wording still matches the published videos.
3. `one-hundred-years` notes that the Quran does not name the person, while some well-known tafsir works identify him as Uzair (আ.). This distinction was preserved and should remain under owner review.
4. Rajab content continues to separate Quran/Hadith instruction from a scholar’s analogy. That distinction should stay.
5. Some older videos have thinner source lists than newer ones. No missing numbers were invented.

## Missing source materials

- No full transcripts were watched frame by frame. Introductions are based on published YouTube descriptions, existing overviews, research notes, and creative notes.
- `ashab-al-fil` published description names Surah Al-Fil but does not include a separate link list.
- `thorn` published description cites Bukhari and Muslim but does not give Hadith numbers.
- `thirsty-dog` published sources include Riyadussalihin 126 and a general Bukhari/Muslim attribution.
- `one-hundred-years` currently lists two Quran links from the published record.
- No `credits.json` files exist, so no Creative Passport / verified production-credit block is shown.
- No contact email or correction form exists. Corrections still point visitors to the YouTube channel.
- Draft series have no published videos, so they remain hidden.

## Browser review findings

Reviewed on desktop 1440 and mobile 390 / 360.

- Homepage hero title `লোহা: মহাবিশ্ব থেকে আমাদের শরীরে` wraps cleanly on desktop and mobile.
- Buttons `ভিডিওটি দেখুন` and `বিস্তারিত জানুন` fit on mobile.
- Desktop navigation labels, including `নির্মাণের নেপথ্যে` and `পড়ার জায়গা`, fit at 1440 with no horizontal overflow.
- Mobile menu opens and shows the rewritten labels.
- English video pages show `ইংরেজি ভিডিও` and keep the original English title.
- Search for `মহাবিশ্ব` finds the iron episode by its website title.
- Library article, About, corrections, process, and 404 pages render the rewritten copy.
- Video play control still loads the embed only after click.
- No horizontal overflow at 390 or 360 on the homepage.
- Bengali line breaks on About and the iron article remain readable.
- Long English card titles wrap; they are not truncated in a way that hides the English identity.

No layout restyle was required. The existing cinematic dark surfaces and warm paper surfaces were kept.

## Actual test results

```text
npm run check
Content validation passed.
ESLint passed.
TypeScript passed.
Static build produced 56 pages.

npm run test:e2e
12 passed.
```

Expected existing warning: `metadataBase` is unset because `productionDomain` is still `null`.

## Remaining limitations

- The live Vercel site will not show this rewrite until the owner authorizes a push and deploy.
- YouTube titles remain click-oriented by design. Website introductions were rewritten; original titles were not replaced on YouTube.
- Some creative notes are still short because the published record does not contain storyboard decisions, draft changes, or audience-feedback loops.
- Process and standards pages still distinguish documented practice from future intent. That honesty was kept, in simpler language.
- Internal import inventory and older QA documents still contain historical wording. They are not public pages.
- Changes are prepared locally and have not been committed or pushed.

## Permanent editorial safeguards added

- `docs/EDITORIAL_STYLE_GUIDE.md`
- `.cursor/skills/house-of-hikmah-bengali-editor/SKILL.md`
- Publisher skill now requires the Bengali editor skill before public copy
- `AGENTS.md` and `.cursor/rules/editorial-language.mdc`

Future workflow:

Remotion production → research and creative log → Bengali editorial skill → source and accuracy review → website publisher skill → content validation → GitHub → Vercel

---
title: 'AI Overviews and AI Mode in Search Console: What You Can See Now, and a 15-Minute Monthly Check'
description: 'Since December 1, 2026, Search Console shows clicks and CTR from Google''s AI Overviews and AI Mode. What a small business can see, how to read it, and a 15-minute monthly check.'
pubDate: 2027-01-04
lang: en
translationKey: search-console-ai-overviews-ai-mode-report
category: ai-marketing
keywords:
  - Search Console AI Overviews report
  - Search Console AI Mode clicks
  - Generative AI performance report
  - AI impression share Search Console
  - Bing Webmaster Tools AI Performance
heroImage: /blog-images/search-console-ai-overviews-ai-mode-report.jpg
heroImageAlt: 'A café owner at a window table before opening, a laptop and a mug of coffee in front of her, looking out at a rainy street while chairs sit upturned on the tables behind her'
quickAnswer: 'Google Search Console has a Generative AI performance report, available to every site worldwide since August 31, 2026, and on December 1 Google added clicks and click-through rate to it. It shows how often links to your site appeared in AI Overviews and AI Mode, by page, country, device and date, but not which searches triggered them. AI query groups with an impression-share range are rolling out to a subset of sites first. For most small businesses, a 15-minute check once a month is enough.'
faq:
  - q: 'Can Search Console show me which searches put my business in an AI Overview?'
    a: 'Not one by one. The Generative AI performance report has no query list, and Google says it can''t expose individual AI queries while meeting its privacy standards. Instead, the Insights report is gaining a Generative AI features card that groups similar searches. It is rolling out to a subset of sites first, and shows an impression-share range only for groups with at least 100 impressions.'
  - q: 'Why can''t I find the Generative AI report in my Search Console?'
    a: 'Google says this usually happens when a site hasn''t received enough impressions in AI features yet, which is common for small local sites. The other possibility is that the site has been excluded under Settings, Search generative AI. Check that setting first; if it says Include, use the main Performance report until the AI report appears.'
  - q: 'Are AI Overview clicks added on top of my normal Search Console clicks?'
    a: 'No. Google says the Generative AI report draws on the Web search type in the main Performance report, and that this traffic stays counted there. The AI report is a separate view of clicks you were already counting, so don''t add the two numbers together.'
  - q: 'Should a local business opt out of AI Overviews and AI Mode?'
    a: 'Rarely. Google says sites that opt out "will not receive traffic or impressions" from its generative AI features, while the AI answers keep appearing without you. The setting doesn''t affect AI training, which Google handles separately through Google-Extended, and Google says it isn''t used as a ranking signal for the rest of Search.'
  - q: 'Does Bing have a similar report?'
    a: 'Yes. Bing Webmaster Tools launched an AI Performance report as a public preview in February 2026. It counts how often your pages are cited in Microsoft Copilot, AI summaries in Bing and some partner services, and shows a sample of the phrases the AI searched for. Microsoft''s announcements describe citation counts, not clicks.'
---

If you read earlier this year that Search Console only shows impressions from Google's AI features, that was true until December 1, 2026. That day Google added clicks and click-through rate to its generative AI reports and began rolling out a view of the topics people search when your site appears in AI answers ([Google Search Central](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)).

For a small business, this is the first free look, straight from Google, at whether AI Overviews and AI Mode send anyone your way. It is also easy to misread. Here is what launched, what the numbers mean, and a 15-minute monthly routine.

## What Google launched, and when

The reporting arrived in three steps:

- **June 3, 2026.** Google introduced Generative AI performance reports for Search (covering AI Overviews and AI Mode) and for Discover. They started with a subset of sites and showed impressions only ([Google Search Central](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)). The same day, Google began testing a setting that keeps a site out of those features ([Google](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/)).
- **August 31, 2026.** Google says both the report and the setting reached all websites worldwide, Canadian sites included.
- **December 1, 2026.** Google added clicks and average CTR, "starting today," and announced AI query groups with an "impression share" figure in the Insights report, rolling out to "a global subset of properties first" ([Google](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)).

Before June, clicks and impressions from AI Overviews and AI Mode were already counted in the regular Performance report, mixed in with everything else. They still are: Google says this data "is included in the overall performance report, where it will continue to be tracked." The new report is a separate view of traffic you were already counting, not extra traffic.

Social accounts added to Search Console as platform properties (Instagram, TikTok, X, YouTube) now get the same AI reporting, Google says.

## What the report shows, and what it doesn't

Google's help centre files it under Performance reports as the **Generative AI performance report (Search)** ([Search Console Help](https://support.google.com/webmasters/answer/16984139)).

- **Metrics:** clicks, impressions and CTR. An impression means a link to your site was shown in an AI Overview or AI Mode answer. A click means someone followed that link to your site.
- **Breakdowns:** pages, countries, devices and dates, plus a filter that separates typed searches from image searches such as Google Lens.
- **Left out:** Search Labs experiments, the Gemini app and other Google products.

What it doesn't give you matters just as much:

- **No query list.** You can't see which searches showed your link. Google says AI searches are longer and often unique, so it "can't expose individual queries" and still meet its privacy standards.
- **No position.** Google's counting rules say an AI Overview takes up a single position on the results page and every link inside it gets that same position ([Search Console Help](https://support.google.com/webmasters/answer/7042828)), so a rank would say little.
- **No split between AI Overviews and AI Mode.** The help page lists no way to separate the two. (In AI Mode, a follow-up question counts as a new search.)

If the report isn't in your account, Google says this "usually happens when your property hasn't received enough impressions" in AI features. The other reason is that your site has been excluded (see the last section). Many small local sites will be in the first group for a while; the routine below still works with the main Performance report.

## How to read impressions without clicks

An impression without a click isn't automatically a lost customer. Plenty of local questions get settled on the results page: opening hours, whether a place takes walk-ins, roughly what something costs. If the answer cited your page and the person then phoned or walked in, Search Console records an impression and no click.

Three habits keep you from over-reading the numbers:

1. **Look at pages, not totals.** Which pages is Google citing? If it's an old blog post rather than the service page that should answer the question, strengthen that service page or link to it.
2. **Compare against yourself.** Use Compare mode for this month against last month, and set your AI CTR next to your overall CTR in the main Performance report. Google says that among sites with daily impressions in its AI features, "50% see a higher click-through rate from those features than from Search overall." That's Google's own figure, and it also means the other half don't.
3. **Don't chase small numbers.** If you get 40 impressions a month, a swing of 10 is noise. Google's help page suggests weekly or monthly granularity when comparing date ranges ([Search Console Help](https://support.google.com/webmasters/answer/17011165)). Wait for three months of data before changing much.

Search Console stops at the click. Calls, bookings and walk-ins live in your phone log, booking system and till, which is why we recommend [setting up conversion tracking](/blog/landing-page-conversion-tracking-guide/) before judging any channel.

## Which searches to check when there's no query list

Since the AI report won't name searches, combine three views.

**1. Insights → Queries leading to your site → Generative AI features.** When this card reaches your site, it shows top, trending-up and trending-down groups of similar searches, each with impressions and an impression-share range from 0–20% up to 80–100%. Google defines impression share as "how often generative AI responses for a query group included a link to your site," and shows it only for groups with at least 100 impressions ([Search Console Help](https://support.google.com/webmasters/answer/16308503)).

**2. The main Performance report, with four saved filters.** These numbers mix AI and regular results, but they show whether the searches you care about are growing. Use **Queries containing** for:

- **Your business name**, plus common misspellings.
- **"near me"**.
- **Category plus neighbourhood**, such as "physio kitsilano" or "dim sum richmond".
- **Chinese-language searches.** Choose **Custom (regex)** and enter `\p{Han}`, which matches any query containing Chinese characters. Search Console uses RE2 regex syntax, which supports this.

**3. The AI report's Pages view, filtered to your Chinese pages.** If your Chinese content lives under a path like /zh/, filter for URLs containing /zh/ to see whether those pages appear in AI answers at all. The report has no language breakdown, so this is the closest you'll get.

Our [keyword research guide](/blog/keyword-research-in-the-ai-era/) turns those lists into pages, and the [local SEO guide](/blog/local-seo-guide-vancouver-small-business/) explains why neighbourhoods deserve their own.

## The 15-minute monthly routine

Pick a fixed day, such as the first Monday of the month.

1. **Generative AI report (3 minutes).** Set the dates to the last full month, compare with the month before, and filter Country to Canada. Note clicks, impressions and CTR.
2. **Pages (3 minutes).** Is the right page showing for each main service? Note anything new or missing. Google's own guide suggests checking which pages are consistently visible and which spike and fade ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).
3. **Insights (3 minutes).** If you have the Generative AI features card, find the group closest to your main service in your area and note its impression-share range.
4. **Saved filters (4 minutes).** Run your four filters in the Performance report and note the clicks for each.
5. **Write it down (2 minutes).** Use the export button or add three lines to a spreadsheet: what went up, what went down, one thing to fix this month.

When something looks off:

- **A key service never appears.** The page probably doesn't answer the question plainly. Put the facts in text on the page: what you do, where, price ranges, hours, languages spoken. Google says AI features need no special markup or AI-specific files. Our [GEO guide](/blog/generative-engine-optimization-guide/) covers the rest.
- **Your Chinese pages never appear.** Make sure they are real text pages with their own URLs that Google can index, not images or PDFs.
- **Searches for your business name are falling.** Look at your Google Business Profile and reviews before your website. [How AI assistants recommend local businesses](/blog/how-ai-assistants-recommend-local-businesses/) explains which sources they lean on.

## How this compares with Bing's AI Performance report

Microsoft got there first. In February 2026, Bing Webmaster Tools launched an AI Performance report as a public preview, showing how often your pages are cited in "Microsoft Copilot, AI-generated summaries in Bing, and select partner integrations" ([Bing Webmaster Blog](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)). The differences are useful:

- **What it counts.** Total citations, the average number of your pages cited per day, and citations per page. Microsoft's announcements describe citation counts, not clicks.
- **Queries.** It shows "grounding queries," the phrases the AI searched for when it pulled in your content. Microsoft says these are a sample, but that's closer to a query list than Google offers.
- **Topics.** A beta Topics Portfolio, added in October 2026, groups those phrases into topics and lists "opportunity queries" where other sites are cited and yours isn't. Microsoft says topics without enough activity aren't shown, so a small site may see few or none ([Bing Webmaster Blog](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/)).

So Google tells you about clicks; Bing hints at what the AI was looking for. Webmaster Tools is separate from your Bing Places listing; our [Bing Places guide](/blog/bing-places-setup-guide/) covers the listing side. And if ChatGPT matters to your customers, its Business Hub reports mentions, which we covered in [ChatGPT business profiles](/blog/chatgpt-business-profile-vancouver/).

## Should you switch Google's AI features off?

Since August 31, every site has a setting under **Settings → Search generative AI** that excludes its links and content from AI Overviews, AI Mode and the generative AI features in Discover ([Search Console Help](https://support.google.com/webmasters/answer/16908024)). Google says excluded sites "will not receive traffic or impressions" from those features. The setting isn't used as a ranking signal for the rest of Search, it doesn't affect AI training (that's Google-Extended), and changes take a few days.

For a local business that wants to be found, excluding yourself rarely makes sense: the AI answers keep appearing, you just stop being a source. Do check the setting says Include, especially if a former web developer set up your account.

These reports won't tell you everything, but they're free and fifteen minutes a month is enough to spot the pages that matter and the ones that are missing. For a second opinion, try our [free AI visibility check](/audit/). Fixing what it finds is the work our [local SEO and AI search](/services/local-seo-geo/) service does.

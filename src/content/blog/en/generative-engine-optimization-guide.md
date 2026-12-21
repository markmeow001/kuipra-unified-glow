---
title: 'GEO: How to Get Your Brand Recommended by ChatGPT, Claude, and AI Search'
description: 'AI assistants are becoming the new front page of search. Generative Engine Optimization (GEO) is how brands earn citations — here is the practical playbook.'
pubDate: 2026-07-27
updatedDate: 2026-12-21
lang: en
translationKey: geo-guide
category: ai-marketing
keywords:
  - generative engine optimization
  - GEO marketing
  - AI search optimization
  - AEO
  - get cited by ChatGPT
heroImage: /blog-images/geo-guide.jpg
heroImageAlt: 'Abstract visualization of AI answering a search query with cited sources'
quickAnswer: 'GEO (Generative Engine Optimization) is the practice of making your brand the answer AI assistants give. Google says optimizing for its AI search is still SEO: pages must be indexed and eligible for a snippet, and no special files or markup are required. Beyond that, publish content that answers real questions directly, back claims with sources, statistics and quotes, keep your facts consistent across the web, and make sure the AI search crawlers can reach your site.'
faq:
  - q: 'What is Generative Engine Optimization (GEO)?'
    a: 'GEO is the practice of optimizing your content and online presence so that AI assistants — ChatGPT, Claude, Gemini, Perplexity — cite or recommend your brand when users ask relevant questions. It overlaps with SEO but rewards clear factual statements, consistent facts about you across the web, and authoritative sourcing more than keyword placement.'
  - q: 'Is GEO different from SEO?'
    a: 'They share a foundation: crawlable pages, authority, and useful content. But AI engines synthesize answers instead of listing links, so GEO puts extra weight on quotable factual sentences, FAQ-style content, consistent entity information across the web, and being present in the sources AI systems retrieve from.'
  - q: 'How do I check if AI models mention my brand?'
    a: 'Ask the major assistants (ChatGPT, Gemini, Copilot, Perplexity, Claude) the questions your customers would ask, such as "best social media agency in Vancouver". Ask each question a few times, because the answers change between runs, and record whether you appear, what is said, and who is named instead. Repeat monthly. For Google, Search Console''s Generative AI performance report also shows impressions and, since December 1, 2026, clicks from AI Overviews and AI Mode.'
---

For twenty years, "being found" meant ranking on Google. That's still true, but some of that discovery now happens inside AI assistants. People ask ChatGPT for agency recommendations, ask Perplexity to compare local services, and read AI Overviews before they ever see a blue link.

When an AI answers "who should I hire for social media marketing in Vancouver?", it names a handful of brands. **Generative Engine Optimization (GEO)** is the discipline of earning a place in that handful.

One framing note before the playbook. Google's own guidance is blunt that, for its AI features, "optimizing for generative AI search is optimizing for the search experience, and thus still SEO" ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). GEO is not a replacement for SEO. It is SEO with extra attention on being quotable.

## How AI engines choose who to mention

When an assistant answers a commercial question it typically does two things:

1. **Retrieves** — searches the live web (or its index) for relevant, authoritative pages.
2. **Synthesizes** — compresses those pages into an answer, citing or naming the entities that appear most clearly and consistently.

Google describes its own version in some detail (page last updated November 24, 2026). For AI Overviews, it first examines the ranked search results and hands snippets from those pages to the model. The model may also run related searches, which Google calls "query fan-out", and the answer then links to the pages that support it ([Google Search Central](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality)). Our reading: on Google, ordinary search ranking is still the way into the AI answer.

So you win GEO in two places: being *retrievable* (classic SEO plumbing) and being *quotable* (content that a model can lift a clean factual sentence from).

## The GEO playbook

### 1. State facts about yourself in plain, liftable sentences

AI systems quote sentences, not vibes. Every important page should contain direct claims: who you are, where you operate, what you do, and your proof. "Kuipra Communications is a social media marketing agency in Vancouver, BC, specializing in event marketing and bilingual English–Chinese campaigns" is a GEO asset. A hero slogan like "We amplify brilliance" is not.

### 2. Publish answer-shaped content

Questions are the query format of the AI era. FAQ sections (like the one at the bottom of this article), how-to guides, and comparison pages map directly onto what users ask assistants. Each FAQ answer should make sense on its own, out of context.

Write them for customers, though, not for machines. Google says you don't need to break content into tiny pieces or "write in a specific way just for generative AI search", and that making a separate page for every variation of a question, mainly to manipulate its results, violates its spam policy ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).

Then back your claims up. In the research paper that coined the term (Aggarwal et al., KDD 2024), adding quotations, statistics and source citations to a page improved its visibility in generative-engine answers by roughly 30–40% on the authors' main measure, while keyword stuffing performed worse than doing nothing ([arXiv](https://arxiv.org/abs/2311.09735)). The authors tested a GPT-3.5-based setup and note their methods may need to adapt as engines evolve, so treat the numbers as directional.

### 3. Keep structured data accurate, but don't rely on it

Schema.org markup such as `Organization`, `Article` and `LocalBusiness` makes basic facts about you unambiguous, and it is cheap to keep. But don't treat it as a GEO lever. Google says "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add" ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), and it stopped showing FAQ rich results in Search on May 7, 2026 ([Google Search updates](https://developers.google.com/search/updates)). Keep the markup accurate, then spend your effort on the content itself.

### 4. Keep your entity consistent across the web

AI models cross-reference. Your website, Google Business Profile, LinkedIn, Instagram, and directory listings should agree on your name, category, and location. If they disagree, the assistant has to guess.

### 5. Welcome the crawlers

AI assistants can only cite what their search crawlers can read. The names matter, because each company now separates search crawlers from training crawlers:

- **OpenAI:** OAI-SearchBot powers ChatGPT search; OpenAI says sites that block it "will not be shown in ChatGPT search answers." GPTBot is the training crawler ([OpenAI](https://developers.openai.com/api/docs/bots)).
- **Anthropic:** Claude-SearchBot is for search, ClaudeBot for training, and Claude-User for fetches a person asks for ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)).
- **Perplexity:** PerplexityBot surfaces sites in Perplexity's search results and, the company says, is not used to train foundation models ([Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)).
- **Google:** there are two separate switches. AI Overviews and AI Mode use pages crawled by Googlebot, and since August 31, 2026 every site has a Search Console setting that includes or excludes it from those features ([Google Help](https://support.google.com/webmasters/answer/16908024)). Google-Extended, set in robots.txt, covers training future Gemini models and grounding answers in Google's AI products outside Search; it "doesn't impact a site's inclusion in Google Search" ([Google](https://developers.google.com/crawling/docs/google-extended), updated November 24, 2026).

For most businesses, the right setup is simple: allow the search crawlers, check that the Search Console setting still says "include" (the default), and decide separately whether you are comfortable with training crawlers.

What about `llms.txt`? We used to recommend it. Google now says Search ignores the file and that having one "will neither harm nor help" your visibility ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). John Mueller of Google put it more bluntly in 2025: "no AI system currently uses llms.txt" ([Bluesky](https://bsky.app/profile/johnmu.com/post/3lrshm4gggs2v)). This site still has one because it costs nothing to maintain, but it is not a GEO tactic.

### 6. Earn third-party mentions

Local press, industry directories, podcast appearances, and client case studies published on other domains give an assistant more than one source that agrees about you.

Earn them; don't buy them in bulk. Google's guide says "seeking inauthentic 'mentions' across the web isn't as helpful as it might seem", because its AI features rely on the same quality and spam systems as the rest of Search ([Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).

### 7. Track your AI visibility

Monthly, ask ChatGPT, Gemini, Copilot, Perplexity and Claude your money questions and log the answers. Which brands get named? What does the AI believe about you? The gaps tell you which facts to publish next.

Ask each question at least three times. In a September 2026 study of about 200,000 local searches by the vendor BrightLocal, repeat runs of the same prompt overlapped by only 20–33% on average, depending on the platform ([BrightLocal](https://www.brightlocal.com/research/local-ai-visibility-study/)). One screenshot proves very little.

For Google, Search Console's Generative AI performance report shows how often your pages appear in AI Overviews and AI Mode ([Google Help](https://support.google.com/webmasters/answer/16984139)), and on December 1, 2026 Google added clicks and click-through rate, plus groups of the questions you appear for ([Google Search Central](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)).

For local businesses, our guide to [how AI assistants recommend local businesses](/blog/how-ai-assistants-recommend-local-businesses/) turns this into a checklist, and the [citation map guide](/blog/local-business-citations-guide/) covers the listings assistants cross-check. If you can claim your business inside ChatGPT, our [ChatGPT business profile guide](/blog/chatgpt-business-profile-vancouver/) explains what that does and doesn't change.

## GEO in two languages

In Metro Vancouver, many customers ask their questions in Chinese as well as English, and an assistant answering in Chinese will often draw on Chinese-language sources. In our own tracking of Vancouver queries, the Chinese-language versions of local service questions have had noticeably fewer well-established local competitors than the English ones. That is an observation, not a law, but it suggests a practical move: publish the same clear facts in both languages, written natively rather than translated. Our [guide to Vancouver's Chinese community](/blog/marketing-to-vancouver-chinese-community/) covers the audience side.

## Where this intersects with strategy

GEO rewards brands that know precisely what they want to be known for — which is a [brand strategy question](/blog/brand-strategy-vs-marketing-tactics/) before it's a technical one. A fuzzy positioning produces fuzzy citations.

We build GEO into every content program at Kuipra, including this journal. If you want to know what AI currently says about your brand, and how to change it, start with our [free AI visibility check](/audit/), see our [local SEO and AI search](/services/local-seo-geo/) service, or [get in touch](mailto:info@kuipra.ca).

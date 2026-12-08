interface IndustryLocale {
  /** Short name used in cards and breadcrumbs. */
  name: string;
  heading: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  pains: string[];
  approach: string[];
  /** Real-world searches and AI prompts customers use; shown verbatim. */
  queries: string[];
  /** Verified rules and platform facts; every item must trace to a journal source. */
  rules: string[];
  rulesNote?: string;
  faq: { q: string; a: string }[];
}

export interface Industry {
  slug: string;
  heroImage: string;
  /** Service slugs from src/data/services.ts, in display order. */
  services: string[];
  /** Journal slugs; unpublished ones are skipped at build time. */
  related: string[];
  en: IndustryLocale;
  zh: IndustryLocale;
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'restaurants',
    heroImage: '/blog-images/restaurant-marketing-guide-vancouver.jpg',
    services: ['local-seo-geo', 'social-media-management', 'content-creation', 'chinese-marketing'],
    related: [
      'restaurant-marketing-guide-vancouver',
      'restaurant-pre-opening-marketing-plan-vancouver',
      'xiaohongshu-restaurant-marketing-vancouver',
      'restaurant-food-visual-content-guide',
      'google-business-profile-booking-ordering-messaging',
      'google-reviews-management-guide',
      'cafe-marketing-guide-vancouver',
      'white-spot-nostalgia-marketing-teardown',
    ],
    en: {
      name: 'Restaurants',
      heading: 'Marketing for Vancouver restaurants',
      metaTitle: 'Restaurant Marketing Vancouver | Bilingual | Kuipra Communications',
      metaDescription:
        'Bilingual restaurant marketing in Vancouver: Google Maps, reviews, readable menus, short video and Xiaohongshu, so English- and Chinese-speaking diners find you first.',
      tagline: 'Industries · Restaurants',
      intro:
        'Diners decide where to eat on Google Maps, Instagram and Xiaohongshu, and more and more of them simply ask an AI assistant. We make sure that when someone nearby asks, the answer they get about your restaurant is accurate, appetizing and in their language.',
      pains: [
        "Your menu lives in a PDF or a photo, so Google and AI assistants can't read what you actually serve.",
        'Hours, holiday closures or booking links are wrong somewhere (Google, a delivery app, an old directory) and customers find out at the door.',
        'Reviews keep arriving but nobody replies, and the rating slowly drifts.',
        'Half your neighbourhood searches in Chinese, but your profile and posts only speak English.',
      ],
      approach: [
        'A Google Business Profile set up for how diners search: cuisine, neighbourhood, dishes, real photos, and the booking and ordering links you choose.',
        'Your menu and key facts published as real text on your website, so search engines and AI assistants can quote them.',
        "A review habit that follows Google's rules (no incentives, no cherry-picking) and replies in the reviewer's language.",
        'Short-form video and food photography that make each dish look like itself.',
        "Xiaohongshu and Chinese-language content for Chinese-speaking diners, inside each platform's rules.",
        'A monthly check of what Google and AI assistants say about you, with corrections made at the source.',
      ],
      queries: [
        'Where’s good dim sum near Metrotown?',
        'Late-night ramen in downtown Vancouver',
        'Hot pot in Richmond for a group of ten',
        'Kid-friendly brunch in Kitsilano',
        '列治文 有包廂的中餐廳',
        '溫哥華 素食餐廳 推薦',
      ],
      rules: [
        "Google's 2026 review policy prohibits offering anything in exchange for reviews and asking only the customers you expect to be happy.",
        'Booking and ordering partners can add buttons to your Google profile automatically. Since late 2026 you can switch individual partners off and set a preferred link.',
        'Xiaohongshu has banned phone numbers, WeChat IDs and QR codes in notes since March 2025, so the move to WeChat has to happen in the restaurant.',
        "In B.C., large delivery apps' core fees are capped at 20% of an order.",
      ],
      faq: [
        {
          q: 'Can you help a small, independent restaurant?',
          a: "Yes. Most of what moves a neighbourhood restaurant (a precise Google profile, a menu search engines can read, a steady review habit and consistent short video) doesn't need a big budget. We scope the work to what you can keep up.",
        },
        {
          q: 'Can you help before we open?',
          a: 'Yes, and it is the best time to start. Your Google profile, social accounts and first content should be ready before the doors open, so the first people who search for you find something accurate.',
        },
        {
          q: 'Do you handle Xiaohongshu and WeChat?',
          a: 'Yes. We plan and produce Chinese-language content for Xiaohongshu and run WeChat as a channel for regulars, within each platform’s rules, alongside your English-language channels.',
        },
        {
          q: 'Can you guarantee we will show up first on Google Maps?',
          a: 'No, and be wary of anyone who does. Google ranks local results on relevance, distance and prominence, and no agency controls that. We work on the parts you can control and report honestly on what changes.',
        },
      ],
    },
    zh: {
      name: '餐廳',
      heading: '溫哥華餐廳行銷',
      metaTitle: '溫哥華餐廳行銷｜中英雙語｜Kuipra Communications',
      metaDescription:
        '溫哥華中英雙語餐廳行銷：Google 地圖、評論經營、AI 讀得懂的菜單、短影音與小紅書，讓說英文和說中文的食客都先找到你。',
      tagline: '產業方案 · 餐廳',
      intro:
        '現在的食客在 Google 地圖、Instagram 和小紅書上決定去哪吃，也有越來越多人直接問 AI 助理。我們要做的，是讓附近的人一問，得到的答案就是關於你的正確資訊，看了會餓，而且是他看得懂的語言。',
      pains: [
        '菜單只有 PDF 或照片，Google 和 AI 助理根本讀不到你賣什麼。',
        '營業時間、節日休息或訂位連結在某個地方是錯的（Google、外送平台、舊目錄），客人到了門口才發現。',
        '評論一直進來卻沒人回，評分慢慢往下掉。',
        '附近有一半的人用中文搜尋，你的商家檔案和貼文卻只有英文。',
      ],
      approach: [
        '依照食客實際的搜尋方式設定 Google 商家檔案：菜系、街區、招牌菜、真實照片，以及你自己選的訂位和點餐連結。',
        '把菜單和重要資訊做成網站上的文字，讓搜尋引擎和 AI 助理引用得到。',
        '照 Google 規則建立評論習慣（不送好處、不挑客人），並用評論者的語言回覆。',
        '讓每道菜看起來就是它本來樣子的短影音和食物攝影。',
        '在平台規則內，為說中文的食客經營小紅書和中文內容。',
        '每月檢查 Google 和 AI 助理怎麼介紹你，錯的就從源頭修正。',
      ],
      queries: [
        '列治文 有包廂的中餐廳',
        '溫哥華 素食餐廳 推薦',
        'Metrotown 附近 好吃的港式點心',
        '溫哥華市中心 宵夜 拉麵',
        'Hot pot in Richmond for a group of ten',
        'Kid-friendly brunch in Kitsilano',
      ],
      rules: [
        'Google 2026 年的評論政策禁止用任何好處交換評論，也禁止只邀請你預期會滿意的客人。',
        '訂位和點餐合作平台可以自動在你的 Google 商家檔案加上按鈕；2026 年底起，可以逐一關閉合作平台並設定首選連結。',
        '小紅書自 2025 年 3 月起禁止在筆記放電話、微信號和 QR code，導流到微信要在店內完成。',
        'BC 省規定大型外送平台的核心抽成上限為訂單金額的 20%。',
      ],
      faq: [
        {
          q: '小型獨立餐廳也能找你們嗎？',
          a: '可以。讓一家街坊餐廳有起色的事情，大多不需要大預算：精確的 Google 商家檔案、搜尋引擎讀得懂的菜單、穩定的評論習慣，加上持續的短影音。我們會依你做得來的程度規劃。',
        },
        {
          q: '還沒開幕就可以開始嗎？',
          a: '可以，而且這是最好的開始時間。Google 商家檔案、社群帳號和第一批內容，最好在開門前就準備好，讓第一批搜尋你的人看到的是正確的資訊。',
        },
        {
          q: '你們做小紅書和微信嗎？',
          a: '做。我們在平台規則內規劃、製作小紅書的中文內容，並把微信經營成熟客的聯繫管道，和你的英文渠道一起運作。',
        },
        {
          q: '可以保證我們在 Google 地圖排第一嗎？',
          a: '不行，任何這樣保證的人都要小心。Google 依關聯性、距離和知名度排序在地結果，沒有任何代理商控制得了。我們專注在你可以掌握的部分，並誠實回報實際的變化。',
        },
      ],
    },
  },
  {
    slug: 'clinics',
    heroImage: '/blog-images/clinic-marketing-guide-vancouver.jpg',
    services: ['local-seo-geo', 'content-creation', 'chinese-marketing', 'web-design'],
    related: [
      'clinic-marketing-guide-vancouver',
      'fix-wrong-ai-answers-about-your-business',
      'google-reviews-management-guide',
      'google-business-profile-guide-vancouver',
      'local-business-citations-guide',
      'bc-consumer-contract-rules-memberships-packages',
      'xiaohongshu-marketing-vancouver',
      'professional-services-content-marketing-vancouver',
    ],
    en: {
      name: 'Clinics',
      heading: 'Marketing for Vancouver clinics',
      metaTitle: 'Clinic Marketing Vancouver | Dental, Physio, TCM | Kuipra',
      metaDescription:
        "Bilingual marketing for Vancouver clinics (dental, physio, chiropractic, massage, TCM) built around your college's advertising rules, Google Maps and plain-language patient education.",
      tagline: 'Industries · Clinics',
      intro:
        'Patients choose a clinic on Google Maps, by reading answers to their own questions, and more and more by asking an AI assistant, often in Chinese. We build that visibility inside the advertising rules your college sets, so growth never turns into a complaint.',
      pains: [
        "Your Google profile doesn't say whether you direct-bill, which languages you speak or which treatments you offer, so patients pick the clinic that does.",
        "You're not sure what your college now allows (reviews, testimonials, discounts), so marketing stalls.",
        "Your website describes services in clinical shorthand that patients, and AI assistants, can't use to answer their actual questions.",
        'Chinese-speaking patients only find you by word of mouth, because nothing online is in their language.',
      ],
      approach: [
        'We start with your college: we confirm which standard applies and build your approval step into the work.',
        'A Google Business Profile and directory listings that state the facts patients filter by: treatments, direct billing, languages, accessibility and hours.',
        'Plain-language patient-education content in English and Chinese, written from information you provide and approve.',
        "Review handling that follows your college first and Google second, including not asking at all where that's the rule.",
        'Privacy-safe review replies that never confirm someone is a patient.',
        'A monthly check of what Google and AI assistants say about your clinic, with corrections made at the source.',
      ],
      queries: [
        'Physiotherapist near Brentwood that direct bills',
        'Mandarin-speaking acupuncturist in Richmond',
        'RMT open on Sundays in Vancouver',
        'Dentist near Oakridge accepting new patients',
        '本拿比 會說國語的物理治療師',
        '溫哥華 中醫針灸 推薦',
      ],
      rules: [
        "Since April 1, 2026, every B.C. health college operates under the Health Professions and Occupations Act, and several have published new advertising standards.",
        'CCHPBC licensees (chiropractic, massage therapy, naturopathic medicine, TCM and acupuncture) must not ask patients for reviews or give them a review link or prompt.',
        "CHCPBC's standard (physiotherapy, occupational therapy, dietetics, psychology and more) treats reviews as testimonials and expects licensees to monitor directory listings and ask for corrections.",
        'The licensee is responsible for marketing an agency prepares for them; CPSBC and CHCPBC expect that to be secured by contract.',
      ],
      rulesNote:
        "A summary of the standards as we read them in November 2026, not legal advice. Check your own college's current standard.",
      faq: [
        {
          q: 'Which kinds of clinics can you help?',
          a: 'Dental, physiotherapy, chiropractic, massage therapy, naturopathic, TCM and acupuncture, and aesthetics practices. The rules change by college, so the first thing we ask is who regulates the people delivering your treatments.',
        },
        {
          q: 'Can you get us more Google reviews?',
          a: "It depends on your college. If CCHPBC licenses you, no one should be asking patients for reviews, including us. Otherwise we set up a request habit that follows Google's rules: no incentives, no asking only happy patients, no pressure in the clinic.",
        },
        {
          q: 'Do you write medical content?',
          a: 'We write plain-language patient education from information you provide. Clinical accuracy stays with you, because the licensee is responsible for what is published, so every piece goes through your review before it runs.',
        },
        {
          q: 'Can you guarantee more patients?',
          a: "No. The college standards we've reviewed bar clinics from promising results to patients, and we don't promise results to clinics either. We work on the parts you can control and report honestly on what changes.",
        },
      ],
    },
    zh: {
      name: '診所',
      heading: '溫哥華診所行銷',
      metaTitle: '溫哥華診所行銷｜牙醫・物理治療・中醫｜Kuipra',
      metaDescription:
        '為溫哥華牙醫、物理治療、脊骨、按摩、中醫診所打造的中英雙語行銷：以你所屬學院的廣告規範為前提，經營 Google 地圖與白話衛教內容。',
      tagline: '產業方案 · 診所',
      intro:
        '病患透過 Google 地圖、搜尋自己問題的答案來挑診所，也越來越常直接問 AI 助理，而且常常用中文問。我們在你所屬學院的廣告規範內建立這些能見度，讓成長不會變成被投訴。',
      pains: [
        'Google 商家檔案沒寫能不能直接向保險公司請款、會說哪些語言、提供哪些療程，病患就去選有寫的那家。',
        '不確定學院現在允許什麼（評論、推薦見證、折扣），行銷就卡住了。',
        '網站用專業術語介紹服務，病患和 AI 助理都沒辦法拿來回答真正的問題。',
        '說中文的病患只能靠口碑找到你，因為網路上沒有一樣東西是中文。',
      ],
      approach: [
        '從你的學院開始：先確認適用哪一份規範，並把你的審核步驟放進工作流程。',
        'Google 商家檔案和各目錄資料寫清楚病患會篩選的事實：療程、直接請款、語言、無障礙設施、營業時間。',
        '中英文白話衛教內容，依你提供並確認的資訊撰寫。',
        '評論處理先守學院規定、再守 Google 規定；規定不能邀評，就完全不邀。',
        '回覆評論時保護隱私，絕不證實某人是病患。',
        '每月檢查 Google 和 AI 助理怎麼介紹你的診所，錯的就從源頭修正。',
      ],
      queries: [
        '本拿比 會說國語的物理治療師',
        '溫哥華 中醫針灸 推薦',
        '列治文 可以直接請款的牙醫',
        '溫哥華 週日有開的按摩治療',
        'Physiotherapist near Brentwood that direct bills',
        'Mandarin-speaking acupuncturist in Richmond',
      ],
      rules: [
        '2026 年 4 月 1 日起，BC 省所有醫療學院都改依《Health Professions and Occupations Act》運作，多個學院發布了新的廣告規範。',
        'CCHPBC 管轄的脊骨神經、按摩治療、自然療法、中醫與針灸人員，不得請病患留評論，也不得提供評論連結或提示。',
        'CHCPBC（物理治療、職能治療、營養師、心理師等）的規範把評論視為推薦見證，並要求執業者監看目錄資料、發現錯誤要求更正。',
        '代理商替執業者製作的行銷內容，責任仍在執業者身上；CPSBC 和 CHCPBC 都要求以合約確保這一點。',
      ],
      rulesNote: '以上是我們在 2026 年 11 月閱讀各學院規範後的摘要，不構成法律意見，請以你所屬學院的最新規範為準。',
      faq: [
        {
          q: '你們可以幫哪些類型的診所？',
          a: '牙醫、物理治療、脊骨神經、按摩治療、自然療法、中醫與針灸，以及醫美診所。不同學院規定不同，所以我們第一個問題一定是：替你提供療程的人歸哪個學院管。',
        },
        {
          q: '可以幫我們多拿一些 Google 評論嗎？',
          a: '要看你的學院。如果你歸 CCHPBC 管，就沒有人應該請病患留評論，我們也一樣。其他情況，我們會建立符合 Google 規則的邀評習慣：不送好處、不只挑滿意的病患、不在診所裡施壓。',
        },
        {
          q: '你們會寫醫療內容嗎？',
          a: '我們依你提供的資訊撰寫白話衛教內容。臨床正確性由你把關，因為對外發布的內容責任在執業者，所以每一篇都會先經過你審核才上線。',
        },
        {
          q: '可以保證病患變多嗎？',
          a: '不行。我們讀過的學院規範都禁止診所向病患保證療效，我們也不向診所保證成效。我們專注在你可以掌握的部分，並誠實回報實際的變化。',
        },
      ],
    },
  },
];

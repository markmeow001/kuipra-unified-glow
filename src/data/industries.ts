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
  {
    slug: 'beauty',
    heroImage: '/blog-images/beauty-salon-marketing-vancouver.jpg',
    services: ['social-media-management', 'content-creation', 'local-seo-geo', 'chinese-marketing'],
    related: [
      'beauty-salon-marketing-vancouver',
      'google-reviews-management-guide',
      'google-business-profile-guide-vancouver',
      'bc-consumer-contract-rules-memberships-packages',
      'ai-content-labels-instagram-facebook-xiaohongshu',
      'short-form-video-guide-vancouver',
      'xiaohongshu-marketing-vancouver',
      'wechat-private-traffic-playbook',
    ],
    en: {
      name: 'Beauty',
      heading: 'Marketing for Vancouver salons and beauty studios',
      metaTitle: 'Beauty Salon Marketing Vancouver | Hair, Nails, Lashes | Kuipra',
      metaDescription:
        'Bilingual marketing for Vancouver hair salons, barbers, nail, lash and brow studios: Google Maps, real before-and-afters, Xiaohongshu and a rebooking habit that fills the book.',
      tagline: 'Industries · Beauty',
      intro:
        'Beauty clients book from Google Maps, Instagram and Xiaohongshu, and they judge your work from the photos before they ever sit in your chair. We make sure that when someone nearby searches, the portfolio, prices and booking link they find are real, current and in their language.',
      pains: [
        'Your Google profile has the wrong primary category or a handful of old photos, so "nails near me" sends clients to the studio down the street.',
        'Clients love the work, but nobody captures it, so your Instagram goes quiet for weeks at a time.',
        "Rebooking depends on memory, and no-shows leave mid-week gaps you can't refill.",
        'Chinese-speaking clients search Xiaohongshu before they book, and you are not there.',
      ],
      approach: [
        'A Google Business Profile set up the way clients search: the exact primary category, clearly named services, real photos refreshed every month and a booking link two taps from the map.',
        'A capture habit for before-and-afters and short video: consent first, the same corner and light every time, and photos that show the real result.',
        'Signature services with names clients can ask for and search for.',
        "A review habit that follows Google's rules (the same ask for every client, nothing in exchange, no pressure at the chair) and replies in the reviewer's language.",
        'Xiaohongshu notes and WeChat for Chinese-speaking clients, within each platform’s rules.',
        'Rebooking at checkout, automated reminders and a contact list clients have agreed to, so the calendar fills without deep discounts.',
        'A monthly check of what Google and AI assistants say about you, with corrections made at the source.',
      ],
      queries: [
        'Nail salon near Metrotown open on Sunday',
        'Lash extensions in Kitsilano',
        'Balayage specialist in Richmond',
        "Men's fade in Burnaby, walk-ins welcome",
        '列治文 美甲 推薦',
        '溫哥華 接睫毛 推薦',
      ],
      rules: [
        "Google's 2026 review policy rules out offering anything for a review, asking only the clients you expect to be happy, pressuring clients to review while they're in the salon and asking them to include specific content.",
        "Google doesn't permit unnecessary information, such as a neighbourhood that isn't on your sign, in your business name, and says it could get your profile suspended.",
        'Since March 31, 2025, B.C. law says a contract term that stops a customer from posting a review online is void.',
        'If you sell prepaid packages or memberships, check the B.C. consumer-law changes in force since August 1, 2026: auto-renewing terms of 60 days or less must be cancellable at any time without charge, and longer terms need a renewal notice 30 to 60 days ahead.',
        "Under Canada's anti-spam law, a client who bought from you in the last two years gives you implied consent for promotional messages, including on WeChat; every message must name your business and offer an unsubscribe.",
        'Xiaohongshu has banned phone numbers, WeChat IDs and QR codes in notes since March 2025, so the move to WeChat has to happen in the salon.',
      ],
      rulesNote:
        'A summary of these rules as we read them in December 2026, not legal advice. Medical aesthetics (injectables, lasers and similar treatments) fall under health-college advertising rules; see our clinic page.',
      faq: [
        {
          q: 'Which beauty businesses do you work with?',
          a: 'Hair salons, barbershops, nail, lash and brow studios, skin-care studios and day spas. Medical aesthetics such as injectables are delivered by regulated health professionals, so their college’s advertising rules apply; our clinic page covers how we work there.',
        },
        {
          q: 'Can you get us more Google reviews?',
          a: "We set up a habit that follows Google's rules: the same ask for every client, such as a QR code at the front desk and the review link in every post-visit message, with no discount in exchange, no pressure at the chair and no suggested wording. Clear service names give clients the words without you asking.",
        },
        {
          q: 'Should we discount to bring in new clients?',
          a: "Carefully. Deep discounts tend to attract clients who leave when the price returns to normal. A modest first-visit offer tied to rebooking, referral credit for regulars and bundles that raise the average ticket usually work better. Never tie an offer to a review; Google doesn't allow it.",
        },
        {
          q: 'Can you guarantee a fully booked calendar?',
          a: 'No, and be wary of anyone who does. We work on the parts you can control (your Google profile, your portfolio, your rebooking habit and your channels) and report honestly on what changes.',
        },
      ],
    },
    zh: {
      name: '美業',
      heading: '溫哥華美業行銷',
      metaTitle: '溫哥華美業行銷｜美髮・美甲・美睫｜Kuipra',
      metaDescription:
        '溫哥華美髮、理髮、美甲、美睫、美眉工作室的中英雙語行銷：Google 地圖、真實的前後對比、小紅書，加上讓預約表填滿的回訪習慣。',
      tagline: '產業方案 · 美業',
      intro:
        '美業的客人在 Google 地圖、Instagram 和小紅書上預約，坐上你的椅子之前，就已經從照片判斷過你的手藝。我們要做的，是讓附近的人一搜尋，看到的作品、價格和預約連結都是真的、最新的，而且是他看得懂的語言。',
      pains: [
        'Google 商家檔案的主要類別設錯，或只有幾張舊照片，搜「附近美甲」的客人就去了隔壁那家。',
        '客人很滿意，但沒人記得拍下來，Instagram 一停就是好幾個禮拜。',
        '回訪預約全靠記性，no-show 留下的平日空檔補不回來。',
        '說中文的客人預約前會先上小紅書搜，你卻不在上面。',
      ],
      approach: [
        '依照客人實際的搜尋方式設定 Google 商家檔案：精確的主要類別、名稱清楚的服務項目、每月更新的真實照片，以及從地圖點兩下就能預約的連結。',
        '建立拍攝前後對比和短影音的習慣：先取得同意，每次同一個角落、同樣的光線，照片呈現真實的成果。',
        '替招牌服務取客人叫得出、也搜得到的名字。',
        '照 Google 規則建立評論習慣（每位客人都同樣邀請、不送好處、不在座位上施壓），並用評論者的語言回覆。',
        '在平台規則內，為說中文的客人經營小紅書和微信。',
        '結帳時就約好下次、自動提醒，加上客人同意加入的聯絡名單，不靠大幅折扣也能填滿預約表。',
        '每月檢查 Google 和 AI 助理怎麼介紹你，錯的就從源頭修正。',
      ],
      queries: [
        '列治文 美甲 推薦',
        '溫哥華 接睫毛 推薦',
        'Metrotown 附近 週日有開的美甲店',
        '本拿比 男士理髮 可以直接走進去',
        'Lash extensions in Kitsilano',
        'Balayage specialist in Richmond',
      ],
      rules: [
        'Google 2026 年的評論政策禁止用任何好處交換評論、只邀請你預期會滿意的客人、在店裡施壓要客人留評論，以及要求客人寫特定內容。',
        'Google 不允許在商家名稱加上不必要的資訊（例如招牌上沒有的街區名），並表示可能因此停權。',
        '2025 年 3 月 31 日起，BC 省法律規定：阻止客人在網路上發表評論的合約條款一律無效。',
        '如果你賣預付套票或會員方案，請留意 2026 年 8 月 1 日生效的 BC 消費者法修正：60 天以內自動續約的方案必須能隨時免費取消，更長的方案要在續約前 30 到 60 天寄出通知。',
        '依加拿大反垃圾訊息法（CASL），兩年內跟你消費過的客人視為默示同意接收促銷訊息（微信也算），但每則訊息都要寫明商家名稱並提供取消訂閱的方式。',
        '小紅書自 2025 年 3 月起禁止在筆記放電話、微信號和 QR code，導流到微信要在店內完成。',
      ],
      rulesNote:
        '以上是我們在 2026 年 12 月閱讀相關規定後的摘要，不構成法律意見。醫美療程（針劑、雷射等）屬於醫療學院的廣告規範範圍，請看我們的診所行銷頁。',
      faq: [
        {
          q: '你們服務哪些美業店家？',
          a: '美髮沙龍、理髮店、美甲、美睫、美眉工作室、皮膚管理和 SPA。針劑等醫美療程由受規管的醫療人員執行，適用他們所屬學院的廣告規範，這部分請看我們的診所行銷頁。',
        },
        {
          q: '可以幫我們多拿一些 Google 評論嗎？',
          a: '我們會建立符合 Google 規則的邀評習慣：每位客人都用同樣的方式邀請，例如櫃台放 QR code、每則回訪訊息附上評論連結，不送折扣、不在座位上施壓、也不教客人怎麼寫。服務名稱取得清楚，客人自然寫得出來。',
        },
        {
          q: '要用折扣吸引新客人嗎？',
          a: '要小心。大幅折扣常吸引到價格一恢復就離開的客人。跟回訪綁在一起的小額首次優惠、給老客人的推薦回饋，以及能提高客單價的組合，通常更有效。優惠絕對不能跟評論綁在一起，Google 不允許。',
        },
        {
          q: '可以保證預約表全滿嗎？',
          a: '不行，任何這樣保證的人都要小心。我們專注在你可以掌握的部分：Google 商家檔案、作品集、回訪習慣和經營的渠道，並誠實回報實際的變化。',
        },
      ],
    },
  },
  {
    slug: 'cafes',
    heroImage: '/blog-images/cafe-marketing-guide-vancouver.jpg',
    services: ['social-media-management', 'content-creation', 'local-seo-geo', 'chinese-marketing'],
    related: [
      'cafe-marketing-guide-vancouver',
      'breka-24-hour-bakery-teardown',
      'restaurant-food-visual-content-guide',
      'made-in-canada-product-of-canada-claims',
      'google-business-profile-booking-ordering-messaging',
      'restaurant-pre-opening-marketing-plan-vancouver',
      'xiaohongshu-marketing-vancouver',
      'wechat-private-traffic-playbook',
    ],
    en: {
      name: 'Cafés & bakeries',
      heading: 'Marketing for Vancouver cafés and bakeries',
      metaTitle: 'Café & Bakery Marketing Vancouver | Bilingual | Kuipra',
      metaDescription:
        'Bilingual marketing for Vancouver cafés, bakeries and bubble tea shops: accurate hours on every map, drinks and pastries worth posting, Xiaohongshu and a regulars list you own.',
      tagline: 'Industries · Cafés & bakeries',
      intro:
        'Café and bakery visits are decided within a few blocks and a few minutes, on Google Maps, Instagram and Xiaohongshu, and more and more by asking an AI assistant. We make sure that when someone nearby looks, your hours are right, your signature item looks like itself, and the answer is in their language.',
      pains: [
        "Your hours are wrong on Google, Apple Maps or an old directory, so \"open now\" searches send people to a locked door, or to the café next door.",
        'Customers post your drinks and pastries, but nothing in the shop or the menu is designed to be shared, so each photo does less than it could.',
        'Your regulars are anonymous: no loyalty program and no list you can message, so launch days depend on the algorithm.',
        'Chinese-speaking customers search Xiaohongshu for cafés and bubble tea, and you are not in the results.',
      ],
      approach: [
        'A Google Business Profile with the exact categories (coffee shop, bakery, bubble tea), current and holiday hours, and plenty of real photos of drinks, pastries and seating, with the same details on Apple Maps, Bing and directories.',
        'One named signature item, a cup and a corner worth photographing, so every customer photo works for you.',
        'Short video of the pour, the bake and the seasonal drop, plus customer photos reposted with credit.',
        "A seasonal drop calendar that gives regulars a reason to come back.",
        'A simple loyalty program with a clear opt-in, so you can tell regulars about new drinks without breaking the anti-spam law.',
        'Xiaohongshu notes and a WeChat sign-up at the counter for Chinese-speaking customers.',
        'Origin and "local" claims on menus, labels and signs checked against the CFIA’s rules before they go up.',
      ],
      queries: [
        'Café with outlets to work from in Mount Pleasant',
        'Bakery open early near Commercial Drive',
        'Best croissant in Vancouver',
        'Bubble tea open late in Richmond',
        '溫哥華 咖啡廳 推薦',
        '列治文 奶茶 推薦',
      ],
      rules: [
        "Google's 2026 review policy prohibits offering anything in exchange for reviews and asking only the customers you expect to be happy.",
        'Google asks for profile photos that represent reality, without significant alterations or excessive filters or AI, and since December 2, 2026, Instagram and Facebook stop recommending realistic AI images that are posted without a label.',
        'Xiaohongshu has banned contact details, QR codes and other platforms’ links in notes since March 12, 2025, with penalties up to a permanent ban.',
        "Canada's anti-spam law covers promotional texts and instant messages as well as email: you need consent (implied consent from a purchase lasts two years), and every message must name your business and include an unsubscribe.",
        'For food, the CFIA says "Product of Canada" or "Canadian" means all or virtually all major ingredients, processing and labour are Canadian, and "local" means made in the province or territory where it is sold, or within 50 km across a provincial border.',
      ],
      rulesNote:
        'A summary of these rules as we read them in December 2026, not legal advice.',
      faq: [
        {
          q: 'Do you work with bubble tea shops, roasters and bakeries too?',
          a: 'Yes. Cafés, coffee roasters, bubble tea and dessert shops and bakeries share the same pattern: decisions made within a few blocks, a product people like to photograph and a business that lives on regulars.',
        },
        {
          q: 'Can you help before we open?',
          a: 'Yes, and it is the best time to start. Your Google profile, social accounts and first content should be ready before the doors open, so the first people who search for you find accurate hours and something worth visiting for.',
        },
        {
          q: 'Can we call our pastries "local" or "Canadian"?',
          a: 'Only if they meet the CFIA’s definitions. "Canadian" is treated like "Product of Canada", so the major ingredients, processing and labour must be all or virtually all Canadian, and "local" has its own definition. A specific statement, such as baked in Vancouver, is often the safer claim. We check these before anything is published.',
        },
        {
          q: 'Can you guarantee a line out the door?',
          a: 'No, and be wary of anyone who does. We work on the parts you can control (your maps listings, your signature item, your content and your regulars list) and report honestly on what changes.',
        },
      ],
    },
    zh: {
      name: '咖啡店與烘焙坊',
      heading: '溫哥華咖啡店與烘焙坊行銷',
      metaTitle: '溫哥華咖啡店與烘焙坊行銷｜中英雙語｜Kuipra',
      metaDescription:
        '溫哥華咖啡店、烘焙坊和奶茶店的中英雙語行銷：每張地圖上的營業時間都正確、值得拍照的飲品和麵包、小紅書，加上屬於你自己的熟客名單。',
      tagline: '產業方案 · 咖啡店與烘焙坊',
      intro:
        '去哪家咖啡店、哪家麵包店，通常是在幾條街、幾分鐘內決定的：看 Google 地圖、Instagram、小紅書，也越來越常直接問 AI 助理。我們要做的，是讓附近的人一找，看到的營業時間是對的、招牌品項就是它本來的樣子，而且是他看得懂的語言。',
      pains: [
        'Google、Apple 地圖或某個舊目錄上的營業時間是錯的，搜「現在營業」的人不是撲空，就是去了隔壁那家。',
        '客人會拍你的飲品和麵包，但店裡和菜單沒有一樣是為了被分享而設計的，每張照片的效果都打了折。',
        '熟客都是無名氏：沒有集點方案、沒有可以聯絡的名單，新品上市只能看演算法臉色。',
        '說中文的客人在小紅書上搜咖啡店和奶茶，結果裡沒有你。',
      ],
      approach: [
        'Google 商家檔案設定精確的類別（咖啡店、烘焙坊、奶茶店）、最新的營業與節日時間，以及大量真實的飲品、麵包和座位照片；Apple 地圖、Bing 和各目錄也同步一樣的資料。',
        '一個有名字的招牌品項、一個值得入鏡的杯子和角落，讓每張客人拍的照片都替你工作。',
        '拍下拉花、出爐和季節新品的短影音，並在註明出處的前提下轉發客人的照片。',
        '規劃季節新品行事曆，給熟客回來的理由。',
        '簡單的集點方案，加上清楚的同意勾選，通知熟客新品時不會觸犯反垃圾訊息法。',
        '為說中文的客人經營小紅書筆記，並在櫃台邀請加微信。',
        '菜單、標籤和招牌上的產地與「本地」字樣，上線前先對照 CFIA 規定檢查。',
      ],
      queries: [
        '溫哥華 咖啡廳 推薦',
        '列治文 奶茶 推薦',
        'Mount Pleasant 有插座 可以工作的咖啡店',
        'Commercial Drive 附近 很早開的麵包店',
        'Best croissant in Vancouver',
        'Bubble tea open late in Richmond',
      ],
      rules: [
        'Google 2026 年的評論政策禁止用任何好處交換評論，也禁止只邀請你預期會滿意的客人。',
        'Google 要求商家檔案的照片呈現真實樣貌，不得大幅修改或過度使用濾鏡和 AI；2026 年 12 月 2 日起，Instagram 和 Facebook 不再向新觀眾推薦未標示的寫實 AI 圖片。',
        '小紅書自 2025 年 3 月 12 日起禁止在筆記放聯絡方式、QR code 和其他平台連結，最重可永久封號。',
        '加拿大反垃圾訊息法（CASL）除了 email，也涵蓋促銷簡訊和即時通訊：需要取得同意（消費帶來的默示同意效期兩年），每則訊息都要寫明商家名稱並提供取消訂閱的方式。',
        '食品方面，CFIA 規定「Product of Canada」或「Canadian」代表主要原料、加工和人工全部或幾乎全部來自加拿大；「本地」指在銷售所在的省份或地區生產，或跨省但在 50 公里內。',
      ],
      rulesNote: '以上是我們在 2026 年 12 月閱讀相關規定後的摘要，不構成法律意見。',
      faq: [
        {
          q: '奶茶店、咖啡烘豆商和麵包店也能找你們嗎？',
          a: '可以。咖啡店、烘豆商、奶茶和甜點店、麵包店的模式都一樣：客人在幾條街內做決定、產品讓人想拍照，而且生意靠熟客撐起來。',
        },
        {
          q: '還沒開幕就可以開始嗎？',
          a: '可以，而且這是最好的開始時間。Google 商家檔案、社群帳號和第一批內容最好在開門前就準備好，讓第一批搜尋你的人看到正確的營業時間，也看到值得專程來的理由。',
        },
        {
          q: '我們的麵包可以標「本地」或「加拿大」嗎？',
          a: '要符合 CFIA 的定義才行。「Canadian」等同「Product of Canada」，主要原料、加工和人工都要全部或幾乎全部來自加拿大；「本地」也有自己的定義。寫出具體事實（例如「溫哥華現烤」）通常比較安全。這些字樣我們都會在發布前檢查。',
        },
        {
          q: '可以保證門口排隊嗎？',
          a: '不行，任何這樣保證的人都要小心。我們專注在你可以掌握的部分：地圖上的資料、招牌品項、內容和熟客名單，並誠實回報實際的變化。',
        },
      ],
    },
  },
];

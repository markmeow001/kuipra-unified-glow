---
title: 'AI 把你的店講錯了？找出錯誤從哪來、從源頭改正'
description: 'ChatGPT、Gemini 或 Google 的 AI 說你的店已歇業、營業時間是舊的，或把你跟名字相近的店搞混？教你查 AI 怎麼說你、追出錯誤來源，再從源頭改正。'
pubDate: 2027-01-07
lang: zh
translationKey: fix-wrong-ai-answers-about-your-business
category: ai-marketing
keywords:
  - ChatGPT 商家資料錯誤
  - AI 說我的店歇業
  - Google AI 摘要 商家資訊錯誤
  - Gemini 營業時間 錯誤
  - 修正 AI 對商家的錯誤資訊
heroImage: /blog-images/fix-wrong-ai-answers-about-your-business.jpg
heroImageAlt: '雨後的清晨，一家社區小咖啡店的店主推開玻璃門，人行道上的路人停下腳步'
quickAnswer: 'AI 助理講錯你的店，沒有一個地方可以一次改好，因為它們只是轉述在 Google 地圖、Bing、Apple 地圖、Yelp、你的網站和舊網頁上找到的資料。先用中文和英文問各家 AI 你的店的資料，記下錯在哪、它引用了哪些來源，再回頭改正那些來源，從 Google 商家檔案和自家網站開始。也順手在錯誤回答上按倒讚或回報，但沒有任何一家 AI 公司公布過，改正之後多久會反映在回答裡。'
faq:
  - q: '可以直接請 ChatGPT 或 Google 改掉 AI 對我店的錯誤說法嗎？'
    a: '對大多數商家來說，沒有直接的管道。每家 AI 都能在回答上按倒讚或回報，但我們看過的說明頁，沒有一家保證這樣能改正你的商家資料。可靠的做法是改正 AI 讀取的來源，例如 Google 商家檔案、Bing Places、Yelp 和你的網站。如果你能在 ChatGPT 的 Business Hub 認領檔案，可以在那裡修改，不過 OpenAI 表示更新需要一段時間才會出現。'
  - q: 'Google 顯示我的店「永久歇業」，怎麼改回來？'
    a: '如果你是檔案管理者，Google 說明中心的做法是：進入「編輯檔案」的營業時間，選擇「Open with main hours」，地圖和搜尋上的歇業標示就會拿掉。但如果是因為搬家或改名才被標成永久歇業，Google 說不要重新開業，而是新增一個商家檔案。改完之後，也去檢查 Yelp、Apple 地圖和 Bing 有沒有同樣的錯誤。'
  - q: '改正之後，要多久 AI 才會顯示正確資料？'
    a: '沒有人公布 AI 回答的時間表。Google 表示商家檔案的修改通常 10 分鐘內審核完，有時最長要 30 天；更新過的網頁在 Search Console 要求建立索引後，通常一天左右會被收錄，但也可能久得多。之後就看各家 AI 下次什麼時候去讀。每兩三週用同樣的問題再問一次，並且留下紀錄。'
  - q: 'AI 一直把我的店跟另一家名字很像的店搞混，怎麼辦？'
    a: '讓你的資料不可能被認錯：每個平台的店名、地址、電話完全一致，網站上清楚寫出城市或區域，中英文店名在每個地方都用同一組搭配。真正重複的地點，可以在 Google 地圖上用「建議修改」回報。Google 也表示，Organization 結構化資料有助於它在搜尋結果中區分你的機構。'
---

大部分老闆是被客人提醒才發現的：「ChatGPT 說你們已經收了」，或是 Google 的 AI 列出兩年前的營業時間。更麻煩的是那些沒開口的客人，他們相信了 AI 的答案，就直接去了別家。

這不是少數情況。行銷軟體公司 SOCi 的 [2026 本地能見度指數](https://golocal.soci.ai/rs/355-TUF-572/images/SOCi%202026%20LVI.pdf)調查了美國約 35 萬個連鎖品牌據點，發現 ChatGPT 和 Perplexity 給出的商家聯絡資料，正確率都只有約 68%。Gemini 是 100%，但那是拿 Google 地圖當標準答案比出來的，而 Gemini 本來就以 Google 地圖為依據。換句話說，你在 Google 地圖上的資料錯了，Gemini 就會跟著錯。

我們寫過 [AI 助理怎麼決定推薦哪家店](/zh/blog/how-ai-assistants-recommend-local-businesses/)。這篇要回答的是另一個問題：AI 講錯了你的店，該怎麼改？

## 第一步：先看看 AI 怎麼說你

用陌生人的角度去查，別讓你自己的使用紀錄影響答案：

- <strong>ChatGPT：</strong>登出再問（OpenAI 表示未登入也能用網路搜尋），或開一個[臨時對話](https://help.openai.com/en/articles/8914046-temporary-chat-faq)（Temporary Chat）並選擇不個人化（Unpersonalized）的選項，這樣就不會用到記憶和自訂指令。
- <strong>Gemini：</strong>開一個臨時對話，Google 表示這種對話[不會用來個人化](https://blog.google/products/gemini/temporary-chats-privacy-controls/)你的使用體驗。
- <strong>Google 的 AI 摘要和 AI 模式：</strong>用瀏覽器的無痕視窗搜尋。
- <strong>Copilot 和 Perplexity：</strong>開一個新對話。

然後用客人的口吻，帶上店名和城市問：

- 「[店名] 在 [城市] 現在有營業嗎？營業時間是幾點？」
- 「[店名] 的地址和電話是什麼？」
- 「[店名] 還在營業嗎？還是已經關了？」
- 「[店名] 的 [服務] 大概多少錢？」
- 「介紹一下 [區域] 的 [店名]。」

英文也要問一輪，用你的英文店名，例如 "Is [business name] in [city] still open?"。不少客人是用英文問的，而同一個 AI 用中文和英文回答時，可能會抓到不同的網頁。如果你的中英文店名不一樣，兩個名字都要查。

每個問題問兩三次，因為每次的回答可能不同。每找到一個錯誤，就記下日期、哪個 AI、問了什麼、錯在哪裡、引用了哪些來源。ChatGPT 用到網路搜尋時會附上引用，可以點「View sources」看全部來源（[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)）；Gemini 有來源時會出現「來源」按鈕（[Google](https://support.google.com/gemini/answer/14143489)）；Copilot 會在回答下方列出[引用連結](https://support.microsoft.com/en-us/microsoft-copilot/transparency-note-for-microsoft-copilot)。這些連結，就是追查錯誤來源最好的線索。

## 第二步：追出錯誤從哪裡來

各家 AI 依賴的資料不一樣：

- <strong>Gemini：</strong>Google 說它「使用 Google 地圖的公開資訊」，來回答地址、網站、評分和營業時間（[Google](https://support.google.com/gemini/answer/16622866)）。
- <strong>Google 的 AI 摘要和 AI 模式：</strong>回答可能包含本地商家資訊，Google 表示商家檔案有助於商家出現在 AI 回應中（[Google 搜尋中心](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。
- <strong>Copilot：</strong>以網路搜尋結果為依據，微軟的文件說明這些搜尋是送到 [Bing 搜尋服務](https://learn.microsoft.com/en-us/copilot/plan/manage-public-web-access)。
- <strong>ChatGPT：</strong>OpenAI 說它「有時會與其他搜尋服務合作」，餐廳的訂位資訊則提到 OpenTable、Resy 和 Yelp（[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)）。

在 SOCi 的研究中，AI 回答本地問題時最常引用的來源是 Google 地圖、各類垂直網站、品牌官網、Yelp 和 Facebook。就從這些地方開始查：

| AI 錯在哪 | 可能的來源 | 先改哪裡 |
| --- | --- | --- |
| 說你「永久歇業」或「暫停營業」 | Google 地圖、Yelp、Apple 地圖或 Bing 上的歇業狀態，有時是搬家留下的 | Google 商家檔案，再來是 Yelp、Apple、Bing |
| 營業時間錯 | 節日或季節性時間沒改回來；忘記管理的舊檔案；網站頁尾 | 每個平台的營業時間，加上你的網站 |
| 舊地址 | 搬家後沒更新的平台和目錄；舊的新聞報導，包括中文媒體 | 每個平台，再來是目錄和媒體 |
| 電話錯 | 追蹤電話、舊目錄、前任老闆的號碼 | 全部統一成同一支電話 |
| 價格或服務錯 | 自家網站的舊網頁和 PDF 菜單、外送平台菜單、舊評論和舊文章 | 先改網站，再改第三方菜單 |
| 跟名字相近的店搞混 | 店名不一致、沒寫清楚城市或區域、重複檔案、中英文店名搭配不一 | 各處統一店名和資料，再處理重複檔案 |

## 第三步：從源頭改正

### Google 商家檔案和 Google 地圖

Gemini 或 Google 的 AI 講錯，第一站就是這裡。登入後選「編輯檔案」，改好儲存。Google 會先審核才上線，通常 10 分鐘內完成，有時最長要 30 天（[Google](https://support.google.com/business/answer/3038311)）。

如果被誤標為歇業，到「編輯檔案 → 營業時間」，選擇「Open with main hours」（照主要營業時間營業）。Google 表示，重新開業之後，地圖和搜尋上「暫停營業」或「永久歇業」的標示就會拿掉。例外是：如果是因為搬家或改名才被標成永久歇業，Google 說不要重新開業，而是新增一個商家並完成驗證（[Google](https://support.google.com/business/answer/15300571)）。

也要留意「Google 更新」。Google 表示會從使用者回報和授權內容蒐集資訊，當這些來源回報你的資料過時，Google 可能會修改你的檔案。收到使用者建議修改的通知後，你有 4 天可以接受或拒絕；過了 4 天沒回應，如果其他公開資訊（「例如你的網站」）支持這項修改，Google 可能就直接發布（[Google](https://support.google.com/business/answer/3480441)）。所以，你的網站就是最後的佐證。

如果錯的檔案不是你的（重複的地點，或名字相近的別家），任何人都可以在 Google 地圖上點「建議修改」（Suggest an edit），回報重複地點或已重新營業。Google 會審核這些建議，所以要等一段時間才會顯示（[Google](https://support.google.com/maps/answer/10552932)）。其他設定可以看 [Google 商家檔案完全指南](/zh/blog/google-business-profile-guide-vancouver/)。

### Bing Places

微軟表示，要改 Bing 地圖上的商家資料，就用 Bing Places for Business 認領或更新（[微軟](https://support.microsoft.com/en-us/bing/add-and-manage-your-business-listing)），服務現在搬到 bing.com/forbusiness。我們找不到官方公布的處理時間。[Bing Places 設定教學](/zh/blog/bing-places-setup-guide/)說明怎麼認領既有的檔案，而不是另開一個。

### Apple 地圖

Apple Business Connect 現在改名為 Apple Business。Apple 表示，客人可以直接從你的地點卡片回報「店其實關了」，Apple 審核後可能會修改你的店名、營業狀態和營業時間。Apple 做了修改會寄 email 通知你；你可以接受，或點「View Details → Edit」提出異議。店名的審核最長可能要五個工作天（[Apple](https://support.apple.com/en-us/guide/business/abcb91c1d565/web)）。如果你沒有帳號權限，任何人都可以在地圖 App 裡用「回報問題」（Report an Issue）回報（[Apple](https://support.apple.com/108924)）。

### Yelp

Yelp 表示，認領商家頁面是免費的，而且認領後你的更新會「立即生效」；沒認領的修改則要經過審核員確認（[Yelp](https://biz.yelp.com/support-center/article/How-do-I-temporarily-close-my-business-or-change-my-business-hours)）。如果頁面顯示歇業但你其實有開，先看看有沒有「Moved to」橫幅指向新的頁面；沒有的話，就提出修改建議（[Yelp](https://biz.yelp.com/support-center/article/How-do-I-report-that-a-closed-business-page-is-actually-open)）。

### 你自己的網站

把正確的店名、地址、電話和營業時間放在同一個聯絡頁面，用文字寫，不要做成圖片。舊的分店頁面、舊 PDF 菜單、舊價目表，該刪就刪、該改就改。Google 表示，LocalBusiness 結構化資料可以告訴它你的營業時間（[Google](https://developers.google.com/search/docs/appearance/structured-data/local-business)），Organization 結構化資料則能幫它「在搜尋結果中區分你的機構」（[Google](https://developers.google.com/search/docs/appearance/structured-data/organization)）。不過 Google 也說，它的 AI 功能[不需要任何特殊標記](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)，所以把結構化資料當成「幫忙辨識身分」，而不是 AI 開關。

改完之後，請搜尋引擎重新看一次。在 Search Console 用「網址審查 → 要求建立索引」，把更新過的頁面送進 Google 的佇列；Google 表示通常一天左右，但也可能久得多，而且不保證收錄（[Google](https://support.google.com/webmasters/answer/9012289)）。[IndexNow](https://www.indexnow.org/) 則可以通知 Bing 等幾個搜尋引擎。

### 目錄、舊文章和評論

舊的目錄資料，能認領就認領、能改就改，重複的就申請移除，[引用版圖指南](/zh/blog/local-business-citations-guide/)列了要查哪些地方。舊報導寫的是你以前的地址，就請媒體更新；你自己帳號發過的舊貼文，例如小紅書或微信公眾號，也把過時的資訊改掉或加註。頁面更新或刪除之後，即使那不是你的網站，也可以用 Google 的[過時內容工具](https://support.google.com/webmasters/answer/7041154)（Refresh Outdated Content）請 Google 更新搜尋結果。客人的評論你改不了，但可以公開回覆、說明正確資訊，做法見 [Google 評論經營](/zh/blog/google-reviews-management-guide/)。

### ChatGPT 的 Business Hub

能認領的話，就在那裡修改。OpenAI 表示，更新「可能需要一段時間」才會出現在檔案或 ChatGPT 的回答中，而且 ChatGPT 也可能參考其他來源（[OpenAI](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt)）。很多加拿大的實體店目前還不能認領，誰可以認領見 [ChatGPT 商家檔案](/zh/blog/chatgpt-business-profile-vancouver/)。

## 第四步：順手回報錯誤的回答

回報不能取代從源頭改正，但只要花一分鐘：

- <strong>ChatGPT：</strong>在回答下方按倒讚（[OpenAI](https://openai.com/form/model-behavior-feedback)）。
- <strong>Gemini：</strong>在登入狀態下按倒讚（Bad response），選原因後送出（[Google](https://support.google.com/gemini/answer/13275746)）。
- <strong>AI 摘要：</strong>按倒讚，再選「回報問題」，選類別、補充說明後送出（[Google](https://support.google.com/websearch/answer/14901683)）。
- <strong>AI 模式：</strong>按倒讚，選類別、補充說明後送出（[Google](https://support.google.com/websearch/answer/16011537)）。
- <strong>Copilot：</strong>微軟表示 Copilot 有[提交回饋的工具](https://support.microsoft.com/en-us/microsoft-copilot/transparency-note-for-microsoft-copilot)，用它回報那則錯誤的回答。
- <strong>Perplexity：</strong>點回答下方的旗子圖示，附上這次查詢的網址、錯在哪裡和正確的答案（[Perplexity](https://www.perplexity.ai/help-center/en/articles/10354902-how-can-i-report-incorrect-or-inaccurate-answers)）。

這幾家公司都沒有說，回報之後會不會改正關於你商家的回答，也沒說要多久。

## 要等多久

有公布時間的只有來源端：上面提到的 Google 審核時間、Apple 店名審核的五個工作天、Yelp 已認領頁面的立即生效。Bing 的修改和 Google 地圖的建議修改，我們都找不到公布的時間；也沒有任何一家 AI 公司說過，來源改正後多久會反映到回答上。每兩三週用同樣的問題再問一次，對照你的紀錄。如果別家都改過來了，只剩某一家還錯，就再回頭查它引用的來源。

## 不要做的事

- <strong>不要另開一個新檔案來繞過錯的那個。</strong>Google 的規範寫明[每家商家只能有一個檔案](https://support.google.com/business/answer/3038177)，OpenAI 的 Business Hub 指南也提醒不要建立重複檔案。認領、改正原本那個就好。
- <strong>不要在店名裡塞關鍵字來「幫 AI 認識你」。</strong>Google 規範不允許在店名加入不必要的資訊，而且這樣反而讓各平台的資料更難對上。
- <strong>不要以為在自己的對話裡糾正 AI 就沒事了。</strong>它之後回答你可能會改，尤其開著記憶功能時，但其他人看到的不會變。
- <strong>不要請親友留評論說「我們有開」。</strong>Google 的[評論政策](https://support.google.com/contributionpolicy/answer/7400114)不允許要求客人寫特定內容。

如果想交給別人來查，我們的[免費 AI 能見度健檢](/zh/audit/)會用中英文問 Google、ChatGPT、Gemini 等 AI 怎麼介紹你的店，再寄一份簡短的書面摘要給你：哪裡錯了、最該先改什麼。長期維持這些資料正確，則是我們[在地 SEO 與 AI 搜尋優化](/zh/services/local-seo-geo/)服務的一部分。

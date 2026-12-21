---
title: 'Search Console 看得到 AI 摘要和 AI 模式的點擊了：小商家每月 15 分鐘檢查法'
description: '2026 年 12 月 1 日起，Google Search Console 除了曝光，也顯示 AI 摘要和 AI 模式帶來的點擊與點閱率。小商家能看到什麼、數字該怎麼解讀，以及每月 15 分鐘的檢查流程。'
pubDate: 2027-01-04
lang: zh
translationKey: search-console-ai-overviews-ai-mode-report
category: ai-marketing
keywords:
  - Search Console AI 摘要
  - Search Console AI 模式 點擊
  - 生成式 AI 成效報表
  - AI 曝光佔比
  - Bing Webmaster Tools AI Performance
heroImage: /blog-images/search-console-ai-overviews-ai-mode-report.jpg
heroImageAlt: '開店前，咖啡店老闆坐在窗邊桌前，面前是筆電和一杯咖啡，望著窗外下雨的街道，身後的椅子還倒放在桌上'
quickAnswer: 'Google Search Console 的「生成式 AI 成效報表」從 2026 年 8 月 31 日起開放給全球所有網站，12 月 1 日又加上了點擊數和點閱率。它告訴你網站連結在 AI 摘要和 AI 模式裡出現幾次、被點幾次，可以按網頁、國家、裝置、日期拆開看，但看不到是哪些搜尋觸發的。AI 查詢群組和「曝光佔比」區間則先開放給部分網站。對多數小商家來說，每月花 15 分鐘看一次就夠了。'
faq:
  - q: 'Search Console 能告訴我，是哪些搜尋讓我的店出現在 AI 摘要裡嗎？'
    a: '沒辦法一筆一筆看。生成式 AI 成效報表沒有查詢清單，Google 的說法是，AI 搜尋往往又長又獨特，公開單一查詢會違反它的隱私標準。替代方案是 Insights 報表新增的「Generative AI features」卡片，會把相似的搜尋歸成群組；目前先開放給部分網站，而且曝光至少 100 次的群組才會顯示曝光佔比區間。'
  - q: '為什麼我的 Search Console 找不到生成式 AI 報表？'
    a: 'Google 說，最常見的原因是網站在 AI 功能裡的曝光還不夠多，小型本地網站很常遇到。另一個可能是網站被設定成排除在外，位置在「設定」裡的「Search generative AI」。先確認那裡選的是 Include（納入）；如果是，就先用一般的成效報表，等 AI 報表出現。'
  - q: 'AI 摘要帶來的點擊，是額外加在原本的點擊數上嗎？'
    a: '不是。Google 表示，生成式 AI 報表的資料來自一般成效報表裡的「網頁」搜尋類型，而且這些流量會繼續算在那裡。AI 報表只是把你本來就有在算的點擊另外拉出來看，兩個數字不要相加。'
  - q: '本地商家該不該退出 AI 摘要和 AI 模式？'
    a: '多數情況不建議。Google 說退出的網站「不會從生成式 AI 功能得到任何流量或曝光」，而 AI 回答照樣會出現，只是不再引用你。這個設定不影響 AI 訓練（那是 Google-Extended 管的），Google 也表示它不會被當成其他搜尋結果的排名訊號。'
  - q: 'Bing 有類似的報表嗎？'
    a: '有。Bing Webmaster Tools 在 2026 年 2 月推出「AI Performance」報表的公開預覽版，統計你的網頁在 Microsoft Copilot、Bing 的 AI 摘要和部分合作服務裡被引用了幾次，並列出 AI 搜尋時用的部分關鍵詞樣本。Microsoft 的公告描述的是引用次數，不是點擊。'
---

如果你今年稍早讀到「Search Console 只看得到 AI 功能的曝光、看不到點擊」，那在 2026 年 12 月 1 日之前是對的。那一天，Google 在生成式 AI 報表裡加上了點擊數和點閱率，也開始推出新的查詢群組，讓你看出你的網站出現在 AI 回答時，大家都在搜什麼（[Google Search Central](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)）。

對小商家來說，這是第一次能免費、直接從 Google 那裡看到：AI 摘要和 AI 模式到底有沒有把客人帶到你的網站。但這些數字也很容易看錯。以下整理 Google 實際推出了什麼、數字代表什麼，以及每月 15 分鐘就能做完的檢查流程。

（Search Console 的中文介面譯名可能和下文略有出入，以下報表和選項名稱以英文介面為準。）

## Google 推出了什麼、什麼時候

這套報表是分三步上線的：

- **2026 年 6 月 3 日**：Google 推出搜尋（涵蓋 AI 摘要和 AI 模式）與 Discover 的「生成式 AI 成效報表」，先開放給部分網站，而且只有曝光數（[Google Search Central](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)）。同一天，Google 也開始測試一個讓網站退出這些功能的設定（[Google](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/)）。
- **2026 年 8 月 31 日**：Google 表示報表和退出設定都已開放給全球所有網站，加拿大也在內。
- **2026 年 12 月 1 日**：Google 宣布「從今天起」加入點擊數和平均點閱率，並在 Insights 報表推出 AI 查詢群組和「曝光佔比」，先開放給「全球的一部分資源」（[Google](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)）。

在 6 月之前，AI 摘要和 AI 模式帶來的點擊和曝光，本來就算在一般的成效報表裡，跟其他搜尋流量混在一起，現在也還是一樣。Google 的說法是，這些資料「包含在整體成效報表中，並會繼續在那裡追蹤」。所以新報表是把你原本就有在算的流量另外拉出來看，不是多出來的流量。

另外，如果你把社群帳號（Instagram、TikTok、X、YouTube）加進 Search Console 成為「平台資源」，Google 表示它們現在也有同樣的 AI 報表。

## 報表看得到什麼、看不到什麼

Google 說明中心把它歸在成效報表底下，名稱是「Generative AI performance report (Search)」（[Search Console 說明](https://support.google.com/webmasters/answer/16984139)）。

- **指標**：點擊數、曝光數、點閱率。曝光代表你的網站連結出現在 AI 摘要或 AI 模式的回答裡；點擊代表有人點了那個連結進到你的網站。
- **拆分方式**：網頁、國家、裝置、日期，另外可以把一般文字搜尋和 Google 智慧鏡頭這類以圖搜尋分開看。
- **不包含**：Search Labs 的實驗功能、Gemini 應用程式和其他 Google 產品。

它「看不到」的部分同樣重要：

- <strong>沒有查詢清單。</strong>你看不到是哪些搜尋讓你的連結出現。Google 的解釋是，AI 搜尋通常比較長、更口語、而且常常獨一無二，公開單一查詢就達不到它的隱私標準。
- <strong>沒有排名。</strong>Google 的計算規則是，一個 AI 摘要在搜尋結果頁上只佔一個位置，裡面所有連結都算同一個位置（[Search Console 說明](https://support.google.com/webmasters/answer/7042828)），所以排名數字本來就沒什麼參考價值。
- <strong>AI 摘要和 AI 模式沒有分開。</strong>說明頁沒有列出把兩者分開的方法。（另外，在 AI 模式裡追問一個問題，會被算成一次新的搜尋。）

如果你的帳號裡找不到這份報表，Google 說「通常是因為你的資源在生成式 AI 功能中的曝光還不夠多」。另一個原因是網站被設成排除（見文末）。很多小型本地網站暫時會屬於前一種情況，不過下面的檢查流程用一般成效報表也做得到。

## 有曝光、沒點擊，該怎麼看

有曝光沒點擊，不一定代表丟了一個客人。很多本地問題在搜尋結果頁就解決了：幾點開門、能不能 walk-in、大概多少錢。如果 AI 回答引用了你的網頁，客人看完就直接打電話或上門，Search Console 記到的就是一次曝光、零次點擊。

三個習慣，幫你不被數字誤導：

1. <strong>看網頁，不要只看總數。</strong>Google 引用的是你哪幾頁？如果是一篇舊文章，而不是本來該回答這個問題的服務頁，就去把服務頁補強，或從那篇文章連過去。
2. <strong>跟自己比。</strong>用比較模式看這個月和上個月，再把 AI 的點閱率和一般成效報表的整體點閱率放在一起看。Google 說，在每天都有 AI 功能曝光的網站中，有 50% 從 AI 功能得到的點閱率高於整體搜尋。這是 Google 自己的數字，反過來說，也有一半的網站並沒有。
3. <strong>別追小數字。</strong>一個月只有 40 次曝光的話，上下差 10 次只是雜訊。Google 的說明頁也建議，比較不同期間時改用每週或每月的資料粒度（[Search Console 說明](https://support.google.com/webmasters/answer/17011165)）。累積三個月的資料再做大改動。

Search Console 只算到「點擊」為止。電話、預約、上門的客人，要看你的通話紀錄、預約系統和收銀機，所以我們一直建議先[設好轉換追蹤](/zh/blog/landing-page-conversion-tracking-guide/)，再來評估任何管道。

## 沒有查詢清單，要怎麼看搜尋

AI 報表不告訴你是哪些搜尋，就把三個地方合起來看。

<strong>1. Insights → Queries leading to your site → Generative AI features。</strong>這張卡片開放到你的網站後，會列出熱門、上升中、下滑中的查詢群組（相似的搜尋歸在一起），每組都有曝光數和曝光佔比區間，從 0–20% 到 80–100% 共五段。Google 對曝光佔比的定義是：某個查詢群組的生成式 AI 回答中，有多少比例附上了你網站的連結；而且只有曝光至少 100 次的群組才會顯示（[Search Console 說明](https://support.google.com/webmasters/answer/16308503)）。

<strong>2. 一般成效報表，存四組篩選條件。</strong>這裡的數字是 AI 和一般搜尋結果混在一起的，但能看出你在意的那些搜尋有沒有在成長。用「Queries containing」（查詢包含）篩選：

- **你的店名**，加上常見的拼錯寫法。
- **「near me」和「附近」**。
- **類別加社區**，例如「列治文 點心」或「physio kitsilano」。
- **中文搜尋**：選「Custom (regex)」（自訂規則運算式），輸入 `\p{Han}`，就會篩出所有含中文字的查詢。Search Console 用的是 RE2 語法，支援這個寫法。

<strong>3. AI 報表的「網頁」分頁，只看中文頁面。</strong>如果你的中文內容放在 /zh/ 這類路徑底下，篩選網址包含 /zh/，就能看出中文頁面到底有沒有出現在 AI 回答裡。報表本身沒有語言拆分，這是最接近的看法。

怎麼把這些搜尋變成網頁，可以參考[AI 時代的關鍵字研究](/zh/blog/keyword-research-in-the-ai-era/)；為什麼每個社區值得有自己的頁面，[本地 SEO 指南](/zh/blog/local-seo-guide-vancouver-small-business/)有解釋。

## 每月 15 分鐘檢查流程

固定一天做，例如每月第一個星期一。

1. **生成式 AI 報表（3 分鐘）**：日期設成上一個完整月份，和再前一個月比較，國家篩選加拿大。記下點擊、曝光、點閱率。
2. **網頁（3 分鐘）**：每項主要服務，出現的是不是對的那一頁？有沒有新出現或消失的頁面？Google 自己的指南也建議分辨哪些頁面穩定出現、哪些只是一時衝高（[Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。
3. **Insights（3 分鐘）**：如果你已經有 Generative AI features 卡片，找出最接近「你的主要服務 + 你的地區」的那一組，記下曝光佔比區間。
4. **四組篩選（4 分鐘）**：在成效報表跑一次四組篩選，記下各組點擊數。
5. **寫下來（2 分鐘）**：用匯出按鈕，或在試算表記三行：什麼上升、什麼下降、這個月要修的一件事。

看到異常時：

- <strong>某項主要服務從來沒出現。</strong>多半是那一頁沒把問題講清楚。把事實用文字寫在頁面上：做什麼、在哪裡、價格範圍、營業時間、會說哪些語言。Google 表示 AI 功能不需要特別的標記或 AI 專用檔案。其他做法見 [GEO 指南](/zh/blog/generative-engine-optimization-guide/)。
- <strong>中文頁面從來沒出現。</strong>確認它們是 Google 能收錄、有自己網址的文字網頁，而不是圖片或 PDF。
- <strong>搜尋你店名的次數在下滑。</strong>先看 Google 商家檔案和評論，再看網站。AI 會參考哪些來源，見[《AI 助理怎麼推薦本地商家》](/zh/blog/how-ai-assistants-recommend-local-businesses/)。

## 跟 Bing 的 AI Performance 報表比一比

Microsoft 其實比 Google 早一步。2026 年 2 月，Bing Webmaster Tools 推出「AI Performance」報表的公開預覽版，統計你的網頁在 Microsoft Copilot、Bing 的 AI 生成摘要和「部分合作整合服務」中被引用的次數（[Bing Webmaster Blog](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)）。兩者的差別很實用：

- <strong>統計什麼。</strong>總引用次數、每天平均被引用的網頁數、各網頁的引用次數。Microsoft 的公告描述的是引用次數，沒有提到點擊。
- <strong>查詢。</strong>它會列出「grounding queries」，也就是 AI 抓取你的內容時用的搜尋詞。Microsoft 說這只是樣本，但比 Google 給的更接近一份查詢清單。
- <strong>主題。</strong>2026 年 10 月加入的 Topics Portfolio（測試版），會把這些搜尋詞歸成主題，並列出「別的網站被引用、你沒有」的機會查詢。Microsoft 表示活動量不夠的主題不會顯示，所以小網站可能只看到幾個，甚至一個都沒有（[Bing Webmaster Blog](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/)）。

簡單說，Google 告訴你點擊，Bing 給你 AI 在找什麼的線索。Webmaster Tools 和 Bing Places 商家檔案是兩回事，商家檔案的部分見 [Bing Places 設定教學](/zh/blog/bing-places-setup-guide/)。如果你的客人也用 ChatGPT，它的 Business Hub 會顯示被提及的次數，我們在 [ChatGPT 商家檔案](/zh/blog/chatgpt-business-profile-vancouver/)一文寫過。

## 要不要關掉 Google 的 AI 功能？

8 月 31 日起，每個網站在「Settings → Search generative AI」都有一個設定，可以把網站的連結和內容排除在 AI 摘要、AI 模式和 Discover 的生成式 AI 功能之外（[Search Console 說明](https://support.google.com/webmasters/answer/16908024)）。Google 說，退出的網站「不會從生成式 AI 功能得到任何流量或曝光」。這個設定不會當成其他搜尋結果的排名訊號，也不影響 AI 訓練（那是 Google-Extended 管的），改了之後要幾天才會生效。

對想被客人找到的本地商家來說，把自己排除在外很少是好主意：AI 回答照樣出現，只是不再引用你。倒是值得進去確認一下設定是 Include（納入），特別是當初幫你開帳號的網頁設計師已經不在了的話。

這些報表不會告訴你所有事，但它免費，每月 15 分鐘就足以看出哪些頁面在發揮作用、哪些一直缺席。想先聽聽第二意見，可以試試我們的[免費 AI 能見度檢查](/zh/audit/)。要把發現的問題修好，就是我們[在地 SEO 與 AI 搜尋優化](/zh/services/local-seo-geo/)服務在做的事。

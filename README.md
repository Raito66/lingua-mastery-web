# LinguaMastery Web

[English](#english) | [繁體中文](#繁體中文)

> **線上體驗**：https://lingua-mastery-web.vercel.app

---

## 繁體中文

### 專案簡介

LinguaMastery 前端網頁應用，使用 React + TypeScript 開發，提供使用者登入、單字書管理、單字學習與統計等功能。

### 技術棧

- **框架**：React 19
- **語言**：TypeScript
- **建置工具**：Vite
- **樣式**：Tailwind CSS
- **HTTP**：Axios
- **路由**：React Router v7
- **部署**：Vercel

### 主要功能

- 使用者註冊 / 登入（密碼欄位支援顯示/隱藏切換）
- Email 驗證流程
- 忘記密碼 / 重設密碼
- 註冊密碼強度驗證（至少 8 碼，須含英文字母與數字）
- 單字書管理（含編輯名稱、語言）
- 單字庫一鍵加入（日文 N5、N4、英文基礎、多益核心，附例句和中文翻譯）
- 每日新單字目標（可自訂，達標後可繼續背）
- 單字管理（CRUD）+ 熟練度 badge 顯示 + 進度條統計 + 搜尋與篩選
- CSV 批次匯入單字（含語言對應範例檔下載、500 筆 / 5MB 上限提示）
- 單字勾選批次刪除
- 閃卡學習模式（含自動朗讀 TTS）
- 選擇題測驗（四選一，答後顯示綠✓紅✗）
- 間隔重複複習（SRS）
- 單字養成（每個單字是一隻生物，複習就是餵食，圖鑑可看孵化與進化進度）
- 學習統計（全局 + 每本書獨立練習次數與準確率）
- 每日學習 Streak（🔥 連續天數 + 今天背了幾個單字）
- 會員專區（顯示名稱編輯、更改密碼、登出其他裝置、關於頁）

### 本地啟動

#### 前置條件

- Node.js 20.19+ 或 22.12+
- 後端 API（本地或 Render）

#### 安裝與啟動

```bash
npm install
npm run dev
```

啟動前需建立 `.env.local`，指定後端網址：

```bash
# .env.local
VITE_API_URL=http://localhost:8080
```

網頁預設運行於 `http://localhost:5173`

#### 測試

```bash
npm test
```

### 專案結構

```
src/
├── api/          # API 呼叫（axios）
│   ├── auth.ts
│   ├── books.ts
│   ├── words.ts
│   ├── study.ts
│   ├── quiz.ts
│   ├── review.ts
│   ├── stats.ts
│   └── profile.ts
├── components/
│   ├── Example.tsx
│   └── Flag.tsx
├── utils/
│   ├── creature.ts
│   └── tts.ts    # Web Speech API 封裝
├── pages/        # 各頁面元件
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── VerifyEmailPage.tsx
│   ├── ForgotPasswordPage.tsx
│   ├── ResetPasswordPage.tsx
│   ├── BooksPage.tsx
│   ├── LibraryPage.tsx
│   ├── WordsPage.tsx
│   ├── StudyPage.tsx
│   ├── QuizPage.tsx
│   ├── ReviewPage.tsx
│   ├── CollectionPage.tsx
│   ├── StatsPage.tsx
│   └── ProfilePage.tsx
├── App.tsx       # 路由設定
└── main.tsx      # 程式進入點
```

### 開發規劃

三個專案共用一份規劃，請看 [API 專案的 README](https://github.com/Raito66/lingua-mastery-api#開發規劃)。

---

## English

### Overview

Frontend web application for LinguaMastery, a gamified language learning platform. Built with React + TypeScript and Vite.

> **Live Demo**: https://lingua-mastery-web.vercel.app

### Tech Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP**: Axios
- **Routing**: React Router v7
- **Deploy**: Vercel

### Features

- User registration / login (password visibility toggle)
- Email verification flow
- Forgot password / password reset
- Registration password strength validation (min 8 chars, letters + numbers)
- Vocabulary book management (edit name & language)
- One-click word library (Japanese N5 and N4, basic English, TOEIC core words, with example sentences)
- Daily new-word goal (adjustable; users can keep going after reaching it)
- Word management (CRUD) + proficiency badges, progress bar, search and filters
- CSV batch word import (language-specific sample file download, 500 row / 5MB limit info)
- Checkbox-based batch word deletion
- Flashcard study mode (with auto TTS)
- Multiple choice quiz (4 options, correct ✓ / wrong ✗ feedback)
- Spaced repetition review (SRS)
- Word creatures (each word is a creature; reviewing feeds it, and a collection page shows how they hatch and evolve)
- Learning statistics (global + per-book study count and accuracy)
- Daily learning streak (🔥 consecutive days + today's count)
- Member profile (edit display name, change password, sign out other devices, About page)

### Getting Started

#### Prerequisites

- Node.js 20.19+ or 22.12+
- Backend API (local or Render)

#### Install & Run

```bash
npm install
npm run dev
```

Before starting, create `.env.local` with the backend URL:

```bash
# .env.local
VITE_API_URL=http://localhost:8080
```

App runs at `http://localhost:5173`

#### Tests

```bash
npm test
```

### Project Structure

```
src/
├── api/          # API calls (axios)
│   ├── auth.ts
│   ├── books.ts
│   ├── words.ts
│   ├── study.ts
│   ├── quiz.ts
│   ├── review.ts
│   ├── stats.ts
│   └── profile.ts
├── components/
│   ├── Example.tsx
│   └── Flag.tsx
├── utils/
│   ├── creature.ts
│   └── tts.ts    # Web Speech API wrapper
├── pages/        # Page components
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── VerifyEmailPage.tsx
│   ├── ForgotPasswordPage.tsx
│   ├── ResetPasswordPage.tsx
│   ├── BooksPage.tsx
│   ├── LibraryPage.tsx
│   ├── WordsPage.tsx
│   ├── StudyPage.tsx
│   ├── QuizPage.tsx
│   ├── ReviewPage.tsx
│   ├── CollectionPage.tsx
│   ├── StatsPage.tsx
│   └── ProfilePage.tsx
├── App.tsx       # Route configuration
└── main.tsx      # Entry point
```

### Roadmap

All three projects share one roadmap: see the [API README](https://github.com/Raito66/lingua-mastery-api#roadmap).

---

## 更新日誌 / Changelog

### v1.0.9 (2026-12-26)
- 新增：持續使用會自動延長登入，90 天沒使用才需重新登入
- 新增：會員專區可以登出其他裝置，手機遺失時不用改密碼
- 修正：網路不穩或伺服器出錯時，首頁不會再把人登出，改成可以重試
- 測試：加入單元測試（`npm test`），GitHub 上也會自動執行

### v1.0.8 (2026-12-25)
- 修正：登入次數過多或連不上伺服器時，不再誤顯示「Email 或密碼錯誤」
- 修正：手機上「編輯」「刪除」按鈕加大並分開，避免按錯
- 修正：iPhone 點輸入欄時畫面自動放大、Android 鍵盤蓋住登入按鈕、小螢幕首頁文字超出框框
- 安全：加上 CSP 等安全標頭，並更新有已知漏洞的套件
- 安全：改密碼後其他裝置會登出，目前這台維持登入

### v1.0.7 (2026-12-25)
- 新增：單字庫頁面 — 日文 N5、N4、英文基礎、多益核心單字，可先預覽再加入，並標明來源與授權
- 新增：例句的中文翻譯；編輯例句時可換行填寫翻譯
- 新增：每日新單字目標，在會員專區調整，達標後可按「繼續背單字」
- 新增：首頁與複習完成頁顯示今天背了幾個單字
- 調整：全站改為深色配色，與 App 一致
- 調整：語言改用國旗圖片，Windows 也能正常顯示

### v1.0.6 (2026-12-25)
- 新增：新增單字本時可直接加入內建的日文 N5、英文基礎單字本
- 新增：單字養成 — 圖鑑頁，複習就是餵食，生物會孵化、進化、退化
- 調整：放寬閃卡、選擇題、複習、統計、單字本與單字頁，電腦版不再縮成手機寬度
- 修正：日文漢字改用日文字型顯示
- 修正：單字本列表在窄畫面的按鈕排版
- 修正：單字未填等級時單字頁整頁空白，編輯時可選「未設定」
- 修正：刪除單字本、批次刪除單字失敗時顯示錯誤訊息

### v1.0.5 (2026-05-27)
- 效能：編輯單字後僅刷新單字列表，不重複呼叫統計 API

### v1.0.4 (2026-05-27)
- 新增：單字列表顯示每本書獨立的練習次數與答題準確率

### v1.0.3 (2026-05-25)
- 新增：單字列表支援即時搜尋（單字 / 翻譯 / 讀音）與熟練度篩選

### v1.0.2 (2026-05-25)
- 新增：單字列表頁加入熟練度進度條與各等級數量統計（已精通 / 已熟悉 / 學習中 / 未學習）

### v1.0.1 (2026-05-22)
- 新增：註冊頁加入顯示名稱欄位
- 修正：重設密碼前端驗證改為 8 碼+英數，加入 axios 30 秒 timeout

### v1.0.0 (2026-05-22)
- 新增：會員專區頁面（`/profile`）— 頭像（姓名縮寫）、顯示名稱、編輯名稱、更改密碼、關於
- 新增：頂部導覽列以頭像圓圈按鈕進入會員專區，並移除獨立登出按鈕

### v0.9.7 (2026-05-22)
- 安全：加入 401 response interceptor，token 過期自動登出並跳回登入頁
- 修正：Word 型別 reading / example 改為 string | null，符合 API 實際回傳
- 修正：StudyPage / ReviewPage submitResult 補 try/catch，失敗不中斷學習流程
- 修正：StudyPage / ReviewPage 進度條改 (index+1)/total，第一題不再顯示 0%
- 修正：WordsPage handleDelete / handleSave 補錯誤處理並顯示提示訊息
- 修正：補上 bookId NaN guard，非數字路由直接導回單字本列表

### v0.9.6 (2026-05-21)
- CSV 匯入顯示語言對應 level 說明（JLPT / TOEIC）
- 新增「下載範例檔」連結（依單字本語言自動切換日文 / 英文範例）
- 顯示匯入限制說明（500 筆、5MB、支援 Shift-JIS）

### v0.9.5 (2026-05-21)
- 登入 / 註冊頁面新增密碼眼睛 toggle（可顯示/隱藏輸入內容）
- 註冊頁新增前端密碼強度驗證（至少 8 碼，須含英文字母與數字）

### v0.8.0 (2026-05-19)
- 部署至 Vercel（https://lingua-mastery-web.vercel.app）

### v0.7.0 (2026-05-19)
- 單字列表新增熟練度 badge（未學習 / 學習中 / 已熟悉 / 已精通）

### v0.6.0 (2026-05-19)
- 新增選擇題測驗頁面（答後顯示綠✓紅✗，支援 TTS 朗讀）
- 書卡「測驗」改名「閃卡」，新增「選擇題」按鈕

### v0.5.0 (2026-05-19)
- 首頁新增 🔥 Streak 區塊（連續天數 + 今日練習數）

### v0.4.0 (2026-05-16)
- 新增 CSV 批次匯入單字（含格式錯誤提示、部分成功顯示）
- 新增單字勾選批次刪除
- 新增 TTS 發音功能（閃卡自動朗讀 + 🔊 手動重播）
- 修正跨瀏覽器 TTS race condition（Firefox / Safari）

### v0.3.0 (2026-05-15)
- 新增 SRS 間隔重複複習頁面（今日到期 + 新單字）
- 單字本列表顯示今日待複習數量徽章
- 新增單字本編輯功能（重新命名、切換語言）

### v0.2.0
- 新增 Email 驗證、忘記密碼、重設密碼頁面

### v0.1.0
- 初始版本：登入、單字書管理、閃卡測驗、學習統計

---

### v1.0.9 (2026-12-26)
- Add: you stay signed in while you keep using it; signing in again is only needed after 90 days without use
- Add: sign out other devices from the profile page, without changing your password
- Fix: a network or server error on the home page no longer signs you out; you can retry instead
- Tests: added unit tests (`npm test`), also run on GitHub

### v1.0.8 (2026-12-25)
- Fixed: too many sign-in attempts or an unreachable server no longer show "wrong email or password"
- Fixed: larger, separated Edit and Delete buttons on phones
- Fixed: iPhone zooming in on input fields, the Android keyboard covering the sign-in button, and home page text overflowing on small screens
- Security: added a CSP and other security headers, and updated packages with known vulnerabilities
- Security: changing the password signs out other devices and keeps the current one signed in

### v1.0.7 (2026-12-25)
- Add: word library page — Japanese N5 and N4, basic English and TOEIC core words, with preview, sources and licences
- Add: Chinese translations of example sentences; the example field accepts a second line for a translation
- Add: daily new-word goal in the member area, and a button to keep going after reaching it
- Add: the number of words practised today on the home and review pages
- Changed: dark colour theme across the site, matching the App
- Changed: language flags are now images, so they also show on Windows

### v1.0.6 (2026-12-25)
- Add: the built-in Japanese N5 and basic English word books can be added from the new-book dialog
- Add: word creatures — a collection page; reviewing feeds creatures, which hatch, evolve and regress
- Changed: wider flashcard, quiz, review, stats, book and word pages on desktop
- Fixed: Japanese kanji are now shown with a Japanese font
- Fixed: book list buttons on narrow screens
- Fixed: the words page went blank when a word had no level; "未設定" (not set) can now be chosen when editing
- Fixed: an error message is shown when deleting a word book or a batch of words fails

### v1.0.5 (2026-05-27)
- Perf: Editing a word only refreshes the word list, skipping the redundant stats API call

### v1.0.4 (2026-05-27)
- Add: Per-book study count and accuracy displayed in word list

### v1.0.3 (2026-05-25)
- Add: Word list supports live search (word / translation / reading) and proficiency filter

### v1.0.2 (2026-05-25)
- Add: Proficiency progress bar and level stats added to word list

### v1.0.1 (2026-05-22)
- Add: Display name field on register page
- Fix: Reset password frontend validation updated to 8+ chars; axios 30s timeout added

### v1.0.0 (2026-05-22)
- Add: Member profile page (/profile) — avatar (initials), display name, edit name, change password, About
- Add: Avatar circle button in header navigates to profile; standalone logout button removed

### v0.9.7 (2026-05-22)
- Security: 401 response interceptor added — auto logout on token expiry
- Fix: Word type reading / example changed to string | null
- Fix: StudyPage / ReviewPage submitResult wrapped in try/catch, failures don't interrupt flow
- Fix: Progress bar changed to (index+1)/total — no longer shows 0% on first card
- Fix: WordsPage handleDelete / handleSave error handling with user-facing messages
- Fix: bookId NaN guard added, invalid routes redirect to books list

### v0.9.6 (2026-05-21)
- CSV import: language-specific level hints (JLPT / TOEIC)
- Added language-specific sample CSV download link (Japanese / English)
- Displays import limits (500 rows, 5MB, Shift-JIS supported)

### v0.9.5 (2026-05-21)
- Added password visibility toggle on login & register pages
- Added frontend password strength validation on register page

### v0.8.0 (2026-05-19)
- Deployed to Vercel (https://lingua-mastery-web.vercel.app)

### v0.7.0 (2026-05-19)
- Added proficiency badge on word list (not learned / learning / familiar / mastered)

### v0.6.0 (2026-05-19)
- Added multiple choice quiz page (green ✓ / red ✗ feedback, TTS auto-play)
- Renamed "測驗" to "閃卡", added "選擇題" button on book cards

### v0.5.0 (2026-05-19)
- Added 🔥 Streak widget on home page (consecutive days + today's count)

### v0.4.0 (2026-05-16)
- Added CSV batch word import (with error reporting & partial success display)
- Added checkbox-based batch word deletion
- Added TTS pronunciation (auto-play on flashcard + 🔊 manual replay)
- Fixed cross-browser TTS race condition (Firefox / Safari)

### v0.3.0 (2026-05-15)
- Added SRS review page (due + new words per session)
- Review count badge on book list
- Added vocabulary book edit (rename & language switch)

### v0.2.0
- Added email verification, forgot password, password reset pages

### v0.1.0
- Initial release: login, vocabulary book management, flashcard study, learning statistics

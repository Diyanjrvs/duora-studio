# DUORA Digital Studio

[![Example checks](https://github.com/Diyanjrvs/duora-studio/actions/workflows/checks.yml/badge.svg)](https://github.com/Diyanjrvs/duora-studio/actions/workflows/checks.yml) [![Performance and accessibility](https://github.com/Diyanjrvs/duora-studio/actions/workflows/browser.yml/badge.svg?branch=main)](https://github.com/Diyanjrvs/duora-studio/actions/workflows/browser.yml) · [Run locally](#run-locally) · [Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

**[Shape the wave ↗](https://diyanjrvs.github.io/duora-studio/#motion)** · [موج متحرک](https://diyanjrvs.github.io/duora-studio/#motion) · [Project board](https://github.com/users/Diyanjrvs/projects/1) · [Implementation notes](https://github.com/Diyanjrvs/duora-studio/issues/1) · [Diyan Manouchehri](https://github.com/Diyanjrvs)

[![DUORA studio banner](https://raw.githubusercontent.com/Diyanjrvs/Diyanjrvs/main/assets/duora-studio.svg)](https://duoradesign.com/)

**Diyan Manouchehri** · Art direction, interface design and development  
[Visit the studio](https://duoradesign.com/) · [Discuss a project](https://duoradesign.com/#contact)

## VELORA · Furniture store

**[Open the original storefront ↗](https://dariush7869.github.io/velora-store/)**　·　[Source code](https://github.com/dariush7869/velora-store)　·　By [Dariush Manouchehri](https://github.com/dariush7869)

Compare up to three pieces, preview different finishes and arrange furniture to scale in Room Studio before adding it to a demo shopping bag.

## DUORA Editions · Arc chair

[Configure a chair](https://diyanjrvs.github.io/duora-studio/editions.html#piece) · [Browse oak samples](https://diyanjrvs.github.io/duora-studio/editions.html#materials) · [Manage demo orders](https://diyanjrvs.github.io/duora-studio/editions.html#orders) · [Source](docs/editions.html)

A shopper and a workshop need different views of the same order. Choose a finish and quantity, then watch the available stock change when the order reaches the desk. Pack the order, dispatch it and export the filtered list as CSV.

**Try it.** Order two Honey chairs. The total is $920 and stock drops from nine to seven. Dispatch the order and filter by Dispatched to check the export. Reload to restore the three sample orders. All pricing and inventory are illustrative. No data leaves the page.

**Reading the order desk** · The stage filter changes the order rows, order value, chair count and CSV export. The available stock figure subtracts all orders from the starting inventory across all finishes, including orders already dispatched. After ordering two Honey chairs from a fresh page, the desk should show **16 chairs available** across Honey (7), Smoke (5) and Ink (4). Switching the filter should leave that figure unchanged.

This independent DUORA implementation connects three ideas explored in [Dariush Manouchehri’s](https://github.com/dariush7869) portfolio — [VELORA](https://dariush7869.github.io/velora-store/), [Material Index](https://dariush7869.github.io/material-index/) and [Forge Operations](https://dariush7869.github.io/forge-operations/).

## My role · Diyan Manouchehri

<a href="https://github.com/topics/html"><img src="https://raw.githubusercontent.com/github/explore/main/topics/html/html.png" width="32" height="32" alt="html" title="html"></a> &nbsp; <a href="https://github.com/topics/css"><img src="https://raw.githubusercontent.com/github/explore/main/topics/css/css.png" width="32" height="32" alt="css" title="css"></a> &nbsp; <a href="https://github.com/topics/javascript"><img src="https://raw.githubusercontent.com/github/explore/main/topics/javascript/javascript.png" width="32" height="32" alt="javascript" title="javascript"></a> &nbsp; <a href="https://github.com/topics/php"><img src="https://raw.githubusercontent.com/github/explore/main/topics/php/php.png" width="32" height="32" alt="php" title="php"></a> &nbsp; <a href="https://github.com/topics/svg"><img src="https://raw.githubusercontent.com/github/explore/main/topics/svg/svg.png" width="32" height="32" alt="svg" title="svg"></a> &nbsp; <a href="https://github.com/topics/git"><img src="https://raw.githubusercontent.com/github/explore/main/topics/git/git.png" width="32" height="32" alt="git" title="git"></a>

I directed the studio’s visual identity and built the journey from the first animated headline to a project brief. I chose separate paths for clients looking for a website and those looking for an identity.

| Area | My contribution |
| --- | --- |
| HTML & CSS | Designed responsive layouts, Persian service pages, RTL type and project case studies. |
| JavaScript, Canvas & SVG | Choreographed the hero and scroll interactions. Used animation frames, resize and intersection observers, and reduced-motion preferences. |
| PHP & JSON | Connected a FormData inquiry flow to server validation, email delivery and success or failure feedback. |
| Search & delivery | Organized service pages and internal links, prepared the XML sitemap, robots rules, Apache configuration and cPanel release. |

**Explore the code** · [Motion](motion.js) · [Layout](motion.css) · [PHP brief validator](brief.php)

Run `php brief.php` with PHP 8 to see a synthetic inquiry. The example sends no email.

<p dir="rtl">در داورا مسیر معرفی خدمات و نمونه‌کارها را طراحی کردم و برای صفحات فارسی، حرکت‌های تعاملی، فرم تماس، سئوی فنی و انتشار سایت روی هاست کار کردم.</p>

## What should a visitor see first?

A manufacturer comparing studios needs to see how I handle a real product. A founder looking for a logo wants to see how I make design decisions. I gave website projects and visual identities their own stories, with a direct route from each story to an inquiry.

| Design decision | Implementation |
| --- | --- |
| Keep the headline readable over motion | Separate the animated line work from the text layer and adjust their scale independently. |
| Let buyers inspect the work | Pair each website with a live link and a walkthrough of its buying process. |
| Adapt the Persian edition | Use right-to-left layout, Persian typography and line breaks that follow the meaning of the headline. |
| Connect the portfolio to sales | A contact form passes the project brief to a PHP handler. |

**Website stack** · HTML, CSS, JavaScript, PHP, SVG

## Motion study

Open [index.html](index.html) with [motion.css](motion.css) and [motion.js](motion.js) beside it. This standalone study demonstrates the studio’s line motif, responsive type and reduced-motion behavior. No dependencies or network requests.

[Website project](https://github.com/Diyanjrvs/pooya-sanat-maham) · [Identity project](https://github.com/Diyanjrvs/psm-brand-identity)

## How the motion works

The graphic has one SVG viewport and 42 ellipses. At each step the horizontal radius shrinks by one unit, the vertical radius grows by one and the initial angle advances three degrees. A negative delay introduces a phase difference. The browser animates transforms without a JavaScript loop running on every frame.

| Constraint | Implementation | How to review |
| --- | --- | --- |
| The headline should stay readable | Two grid columns keep the SVG out of the text | Resize across 680 px and check the single-column layout |
| Visitors may want a still frame | A native toggle sets `aria-pressed` and pauses the ellipses | Tab to **Pause motion**, press Space twice and inspect the state |
| The device requests reduced motion | CSS disables the animation and hides the redundant control | Enable reduced motion before opening the page |

**Scope** · This is an isolated study. The studio website includes project pages and a PHP inquiry endpoint. Neither client messages nor server configuration are part of this demo.

<p dir="rtl">در داورا طراحی رابط، تایپوگرافی فارسی، حرکت و توسعه وب را کنار هم آوردم تا بازدیدکننده از دیدن نمونه‌کار به گفت‌وگو درباره پروژه خودش برسد.</p>


## Interactive lab

The [live gallery](https://diyanjrvs.github.io/duora-studio/) runs from [docs](docs) on GitHub Pages. Switch between motion, frame selection, quote preview and logo construction. All inputs stay in the current page. Open `docs/index.html` locally to try the same experience.

## Run locally

From a clean checkout, use Node.js 22 and PHP 8.2+. The commands use the standard libraries and sample inputs.

```sh
node --check motion.js
php -l brief.php
php brief.php
```

**Manual check** · Pause the animation and resume it. The rings should keep their positions and the pause button should change its pressed state.

### Browser checks

Run from the repository root with Node.js 22 and Chrome installed. Set `CHROME_BIN` to your browser executable if needed.

```sh
npm install --ignore-scripts --no-save --no-package-lock playwright-core@1.56.1
CHROME_BIN="$(command -v google-chrome)" node tests/browser.cjs
```

[Browser checks](https://github.com/Diyanjrvs/duora-studio/actions/workflows/browser.yml) open both local examples at 375 and 1440 CSS pixels. The motion study must pause and resume from the keyboard, show keyboard focus and respect reduced motion. The [lab test](tests/browser.cjs) checks keyboard navigation across four sections in English and Persian and verifies reading direction. With reduced motion enabled, it compares canvas frames at three points. The image must start still, change after Enter activates Play and stay still after Space activates Pause. This also catches a button that changes its label while the animation keeps running.

| Local page | Initial files | Uncompressed bytes | First contentful paint |
| --- | ---: | ---: | ---: |
| Motion study | ≤ 4 | ≤ 8 KiB | < 2.5 s |
| Interactive lab | ≤ 10 | ≤ 100 KiB | < 2.5 s |

The log reports each measurement. These checks cover local rendering and selected accessibility behaviors. Production network performance and screen reader behavior need separate testing.

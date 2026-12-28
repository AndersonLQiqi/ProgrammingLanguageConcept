# Background of C# and Blazor

## 1. History and Purpose

C# was designed at Microsoft in the late 1990s under **Anders Hejlsberg** and officially introduced in **2000** (standardized under **ECMA-334** and **ISO/IEC 23270**). It was created to combine the productivity of Visual Basic with the power of C++, replacing manual memory management with garbage collection, strong static typing, and the **.NET Common Language Runtime (CLR)**.

**Blazor** (*Browser + Razor*) was introduced by **Steve Sanderson** at Microsoft in **2018** on top of **ASP.NET Core**, with Blazor WebAssembly reaching general availability in **2020**. Traditionally, web apps required C# or Java on the server and JavaScript or TypeScript in the browser, duplicating models and validation logic. Blazor removes that split by letting developers build interactive web UIs directly in C# and Razor components.

<p class="section-author">- Low Zhen Qi</p>

## 2. Language Category and Programming Styles

C# with Blazor is a **multi-paradigm** language supporting several programming styles:

* **Imperative & Object-Oriented:** Variables, assignments, loops, classes, interfaces, inheritance, encapsulation, and polymorphism.
* **Functional:** Lambda expressions, delegates, LINQ queries (`.Where()`, `.Select()`), pattern matching, and immutable `record` types.
* **Markup / Programming Hybrid:** Razor `.razor` components embed C# logic and `@code` blocks directly inside HTML markup.
* **Generic & Event-Driven Asynchronous:** Compile-time generics (`List<T>`), `async`/`await`, and UI event callbacks (`@onclick`).

<p class="section-author">- Low Zhen Qi</p>

## 3. Application Domains and Samples

| Domain | Typical Use | Samples |
| :--- | :--- | :--- |
| **Business Software** | Enterprise reporting, `decimal` financial logic, and internal data systems | ERP/CRM portals, accounting dashboards |
| **Web Applications** | Full-stack interactive UIs, portals, and REST APIs | Microsoft Learn, Stack Overflow backend, MudBlazor, Radzen |
| **Desktop & Mobile** | Native and hybrid cross-platform client apps | WPF, WinForms, .NET MAUI |
| **Game Development** | Gameplay scripting with the Unity engine | *Hollow Knight*, *Cuphead*, *Genshin Impact* |

<p class="section-author">- Low Zhen Qi</p>

## 4. Current Popularity Evidence

To evaluate whether C# and the ASP.NET Core / Blazor ecosystem remain widely adopted, two independent evidence types are compared: a search-based **language index** and a **developer survey**.

| Independent Source | Reported Figure | Data Collection Method | Key Limitation / Bias |
| :--- | :--- | :--- | :--- |
| **TIOBE Programming Community Index** *(Dec 2026)* | **#5 globally** (**2.99%** rating); *Language of the Year 2025* | Infers skilled engineers, courses, and third-party vendors worldwide from web search engine counts | Measures public search mindshare rather than production code volume; combines all C# domains rather than isolating Blazor |
| **Stack Overflow Developer Survey** *(2026)* | **C#: 27.1%** (#8 language); **ASP.NET Core: 19.9%** (#4 web tech); **Blazor: 7%** *(30,903 valid responses)* | Voluntary annual online questionnaire completed by developers across 169 countries | Self-selection bias toward online/open-source respondents; under-represents closed corporate `.NET` teams; optional questions have smaller sample sizes (`n`) |

### Visual Evidence (Graphs & Charts)

![TIOBE Index Trend for C#](images/LineChart.png)
*Figure 1: TIOBE Index historical rating trend (2002–2026) with C# highlighted (source: tiobe.com).*

![TIOBE December 2026 Top 10 Rankings](images/RankingList.png)
*Figure 2: TIOBE Index December 2026 ranking showing C# at #5 with a 2.99% rating, -4.27% YoY (source: tiobe.com).*

![Stack Overflow 2026 Language Usage Trend](images/stackLineChart.png)
*Figure 3: Stack Overflow Developer Survey (2017–2026) top 8 languages across 14,099 respondents, ODbL 1.0 (source: survey.stackoverflow.co/2026).*

![Stack Overflow 2026 Programming Languages Ranking](images/stackRankingList.png)
*Figure 4: Stack Overflow Developer Survey 2026 most-used languages ranking showing C# at #8 with 27% (27.1%, 3,826 of 14,099 respondents), ODbL 1.0 (source: survey.stackoverflow.co/2026).*

### Source Analysis & Conclusion
- **TIOBE Index Analysis:** A Top-5 global ranking (**2.99%** in Dec 2026—its first dip below 3% since February 2019, down from **3.39%** in Nov 2026 and **7.26%** in Dec 2025) alongside **2025 Language of the Year** shows sustained visibility across web, enterprise, and game development. However, because search volume fluctuates and aggregates Unity, desktop, and backend traffic, it cannot isolate Blazor adoption alone.
- **Stack Overflow Survey Analysis:** Over one in four respondents (**27.1%**, `n = 14,099`) actively use C#, **19.9%** (`n = 10,281`) use ASP.NET Core, and **6.7%** (`n = 10,281`) use Blazor. Retention sentiment offsets TIOBE's dip: **50.0%** of C# users, **58.0%** of ASP.NET Core users, and **47.4%** of Blazor users want to keep using them (*Admired*). Because voluntary online surveys skew away from private corporate `.NET` teams, these figures represent solid real-world adoption.
- **Conclusion:** Despite different methodologies and biases, both independent sources confirm that **C# and the ASP.NET Core / Blazor ecosystem remain mature, actively maintained, and commercially viable**, making Blazor a reliable choice for modern web development.commercially viable**, making Blazor a reliable choice for modern web development.

<p class="section-author">- Low Zhen Qi</p>

## 5. Implementation Method and Development Tools

C# uses a **hybrid implementation with Just-in-Time (JIT) compilation**. The Roslyn C# compiler (`csc`) translates source code into platform-neutral **Intermediate Language (IL)** bytecode, which the **.NET Common Language Runtime (CLR)** compiles into native machine code on first call and caches for reuse. Depending on deployment, **Ahead-of-Time (AOT)** compilation is also supported. Blazor offers server-side interactivity (via SignalR) and client-side **WebAssembly** execution. Unlike C, C# does not use macro preprocessors such as `#include` or `#define`.

* **Visual Studio:** Full-featured Windows IDE for `.NET` web, desktop, debugging, and database tooling.
* **Visual Studio Code:** Lightweight, cross-platform code editor used to write and manage C# and Blazor projects.
* **C# Dev Kit:** Visual Studio Code extension providing project management, debugging, and code assistance.
* **.NET SDK:** Provides the CLI toolchain (`dotnet`) to create, build, and run apps (this project uses **.NET 10 SDK** and **.NET 11 SDK**).
* **JetBrains Rider:** Commercial cross-platform `.NET` IDE with code analysis and refactoring tools.

<p class="section-author">- Low Zhen Qi</p>
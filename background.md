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
| **Stack Overflow Developer Survey** *(2026)* | **C#: 27.1%** (#8 language); **ASP.NET Core: 19.9%** (#4 web tech); **Blazor: 6.7%** *(shown as 7%; 30,903 valid responses)* | Voluntary annual online questionnaire completed by developers across 169 countries | Self-selection bias toward online/open-source respondents; under-represents closed corporate `.NET` teams; optional questions have smaller sample sizes (`n`) |

### Visual Evidence (Full-Width, Grouped by Source)

<div class="evidence-group">
  <p class="evidence-title">TIOBE Programming Community Index (Dec 2026)</p>
  <figure>
    <img src="images/LineChart.png" alt="TIOBE Index Trend for C#" />
    <figcaption><em>Figure 1: TIOBE historical trend (2002–2026) with C# highlighted at 2.99% on Dec 2, 2026 (tiobe.com).</em></figcaption>
  </figure>
  <figure>
    <img src="images/RankingList.png" alt="TIOBE December 2026 Top 10 Rankings" />
    <figcaption><em>Figure 2: TIOBE Dec 2026 Top 10 ranking — C# #5 at 2.99%, −4.27% YoY (tiobe.com).</em></figcaption>
  </figure>
</div>

<div class="evidence-group">
  <p class="evidence-title">Stack Overflow Developer Survey (2026)</p>
  <figure>
    <img src="images/stackLineChart.png" alt="Stack Overflow 2026 Language Usage Trend" />
    <figcaption><em>Figure 3: Multi-year usage trend (2017–2026) comparing C# (27%) against Python, Java, C, and PHP, n = 14,099, ODbL 1.0 (survey.stackoverflow.co/2026).</em></figcaption>
  </figure>
  <figure>
    <img src="images/stackRankingList.png" alt="Stack Overflow 2026 Programming Languages Ranking" />
    <figcaption><em>Figure 4: 2026 most-used languages (Top 11 shown) — C# #8 at 27.1% (shown as 27%, n = 14,099), ODbL 1.0 (survey.stackoverflow.co/2026).</em></figcaption>
  </figure>
</div>

<div class="analysis-box">
  <h3>Source Analysis &amp; Conclusion</h3>
  <ul>
    <li><strong>TIOBE Index Analysis:</strong> A Top-5 global ranking (<strong>2.99%</strong> in Dec 2026—its first dip below 3% since February 2019, down from <strong>3.39%</strong> in Nov 2026 and <strong>7.26%</strong> in Dec 2025) alongside <strong>2025 Language of the Year</strong> shows sustained visibility across web, enterprise, and game development. However, because search volume fluctuates and aggregates Unity, desktop, and backend traffic, it cannot isolate Blazor adoption alone.</li>
    <li><strong>Stack Overflow Survey Analysis:</strong> Over one in four respondents (<strong>27.1%</strong>, <code>n = 14,099</code>) actively use C#, <strong>19.9%</strong> (<code>n = 10,281</code>) use ASP.NET Core, and <strong>6.7%</strong> (<code>n = 10,281</code>) use Blazor. Retention sentiment offsets TIOBE's dip: <strong>50.0%</strong> of C# users, <strong>58.0%</strong> of ASP.NET Core users, and <strong>47.4%</strong> of Blazor users want to keep using them (<em>Admired</em>). Because voluntary online surveys skew away from private corporate <code>.NET</code> teams, these figures represent solid real-world adoption.</li>
    <li><strong>Conclusion:</strong> Despite different methodologies and biases, both independent sources confirm that <strong>C# and the ASP.NET Core / Blazor ecosystem remain mature, actively maintained, and commercially viable</strong>, making Blazor a reliable choice for modern web development.</li>
  </ul>
</div>

<p class="section-author">- Low Zhen Qi</p>

## 5. Implementation Method and Development Tools

C# uses a **hybrid implementation with Just-in-Time (JIT) compilation**. The Roslyn C# compiler (`csc`) translates source code into platform-neutral **Intermediate Language (IL)** bytecode, which the **.NET Common Language Runtime (CLR)** compiles into native machine code on first call and caches for reuse. Depending on deployment, **Ahead-of-Time (AOT)** compilation is also supported. Blazor offers server-side interactivity (via SignalR) and client-side **WebAssembly** execution. Unlike C, C# does not use macro preprocessors such as `#include` or `#define`.

* **Visual Studio:** Full-featured Windows IDE for `.NET` web, desktop, debugging, and database tooling.
* **Visual Studio Code:** Lightweight, cross-platform code editor used to write and manage C# and Blazor projects.
* **C# Dev Kit:** Visual Studio Code extension providing project management, debugging, and code assistance.
* **.NET SDK:** Provides the CLI toolchain (`dotnet`) to create, build, and run apps (this project uses **.NET 10 SDK** and **.NET 11 SDK**).
* **JetBrains Rider:** Commercial cross-platform `.NET` IDE with code analysis and refactoring tools.

<p class="section-author">- Low Zhen Qi</p>
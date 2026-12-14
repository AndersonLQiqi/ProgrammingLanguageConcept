---

### 3. Copy-Paste into `references.md`

```markdown
# References & Academic Integrity (Section B.5 & C)

## Purpose
This section documents all academic textbooks, formal language specifications, official framework documentation, empirical popularity surveys, and open-source software repositories referenced throughout this **TPL 6213 Programming Language Concept** research website. All entries follow the **American Psychological Association (APA, 7th Edition)** citation style required by Multimedia University to ensure academic transparency and proper attribution of external concepts and source code, and are reviewed weekly as new report sections are updated.

---

## Weekly Reference & Content Update Log

| Week / Date | Updated File(s) | Summary of Changes & Newly Added References |
| :--- | :--- | :--- |
| **Week 3 (Initial M1)** | `README.md`, `background.md`, `sample-application.md`, `references.md` | Established 6-page Docsify structure, initial C#/Blazor background, two-source popularity statistics (TIOBE & Stack Overflow), three candidate sample repositories, and initial APA bibliography. |
| **Week 4 (15 Dec 2026)** | `background.md`, `sample-application.md`, `references.md` | Expanded Section B.1 background with three analytical paragraphs and empirical comparison table; updated Section B.3 (`sample-application.md`) for Milestone 2 local PC execution and complete system flowchart; added Microsoft .NET release notes to APA list. |
| **Upcoming (Weekly)** | `element.md`, `sample-application.md`, `training.md` | *To be updated weekly as Section B.2 code analysis, M2 screenshots, and Section B.4 training materials are finalized.* |

---

## References (APA 7th Edition)

Ecma International. (2023). *ECMA-334: C# language specification* (7th ed.). https://ecma-international.org/publications-and-standards/standards/ecma-334/

kavun. (2023). *blazor-wasm-crud* [Source code]. GitHub. https://github.com/kavun/blazor-wasm-crud

Microsoft. (2026a). *ASP.NET Core Blazor documentation*. Microsoft Learn. https://learn.microsoft.com/en-us/aspnet/core/blazor/

Microsoft. (2026b). *Build a Blazor movie database app (Part 1 – Create a Blazor Web App)*. Microsoft Learn. https://learn.microsoft.com/en-us/aspnet/core/blazor/tutorials/movie-database-app/

Microsoft. (2026c). *C# documentation: Fundamentals, types, and programming guide*. Microsoft Learn. https://learn.microsoft.com/en-us/dotnet/csharp/

Microsoft. (2026d). *dotnet/blazor-samples: BlazorWebAppMovies* [Source code]. GitHub. https://github.com/dotnet/blazor-samples

Microsoft. (2026e). *What's new in .NET 11 and ASP.NET Core*. Microsoft Learn. https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/overview

Mogensen, T. Æ. (2026). *Programming language design and implementation* (2nd ed.). Springer.

Stack Overflow. (2026). *2026 Stack Overflow developer survey*. https://survey.stackoverflow.co/2026/

thbst16. (2022). *dotnet-blazor-crud* [Source code]. GitHub. https://github.com/thbst16/dotnet-blazor-crud

TIOBE Software BV. (2026, November). *TIOBE index for November 2026*. https://www.tiobe.com/tiobe-index/

---

## Code Origin & AI-Use Attribution Summary

| Component | Source / Tool | License / Scope of Use |
| :--- | :--- | :--- |
| **Chosen Sample Application** | Microsoft `dotnet/blazor-samples` (`BlazorWebAppMovies`) | Open-source sample application (MIT License) executed locally on PC for Milestone 2 and analyzed for C# language elements in Section B.2. |
| **Initial M1 Candidate Repositories** | `thbst16/dotnet-blazor-crud` and `kavun/blazor-wasm-crud` | Open-source GitHub repositories evaluated during Milestone 1 candidate comparison. |
| **Website Documentation Engine** | Docsify (`docsify@4`) & PrismJS (`prism-csharp`) | MIT-licensed static Markdown rendering framework hosted via GitHub Pages. |
| **AI Assistance Disclosure** | Google Gemini | Used to assist with literature summarization, APA citation formatting, and Docsify Markdown structuring. All technical content, local execution tests, and code analyses are verified by the project members. |git add background.md sample-application.md references.md
git commit -m "Elaborate background, update M2 sample app flowchart, and add weekly reference log"
git push -u origin anderson-m1-adjustments
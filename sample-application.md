# Sample Application (Section B.3 & Milestone 2)

## Clarification of Project Scope
In accordance with the **TPL 6213** project guidelines, the **C# Blazor sample application** is a standalone ASP.NET Core web application separate from this Docsify research report website:
* **This Website (`ProgrammingLanguageConcept` on GitHub Pages):** Serves as the structured research report presenting theoretical analysis (Sections B.1–B.5) and references (Section C).
* **The Blazor Sample Application (`BlazorWebAppMovies`):** Runs locally on the development PC for **Milestone 2 (M2)** verification and code analysis (Section B.2), and will be deployed to a free server for the final submission (Section B.5).

---

## 1. Chosen Sample Application & Source Citation
After evaluating three candidate repositories during Milestone 1 (`dotnet/blazor-samples`, `thbst16/dotnet-blazor-crud`, and `kavun/blazor-wasm-crud`), the official Microsoft **Blazor Movie Database Web App (`BlazorWebAppMovies`)** was selected as the primary sample application:

| Attribute | Details |
| :--- | :--- |
| **Application Name** | Blazor Movie Database Web App (`BlazorWebAppMovies`) |
| **Official Source & Repository** | Microsoft Learn Blazor Tutorial & GitHub (`https://github.com/dotnet/blazor-samples`) |
| **License** | MIT License (Open Source) |
| **Technology Stack** | C#, Blazor Web App (ASP.NET Core), Razor Components, Entity Framework Core, SQLite |
| **Selection Justification** | Self-contained SQLite database (runs reliably on a local PC without external server setup) while demonstrating all required C# Blazor features: database CRUD, reusable UI components, two-way `@bind-Value` data binding, event handling, data-annotation form validation, authentication, and error handling. |

---

## 2. Local PC Execution Setup (Milestone 2 Verification)
The sample application is configured and verified running locally on the development PC using the .NET SDK and SQLite:

1. **Restore Dependencies & Apply Database Migrations:**
   ```bash
   dotnet restore
   dotnet ef database update
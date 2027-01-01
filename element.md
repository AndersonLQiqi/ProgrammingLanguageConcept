# Basic Elements of C#

This page investigates C#'s core language constructs (**Names & Bindings**, **Expressions & Assignment**, **Control Structures**, and **Subprograms**) using standalone proof snippets grounded in the **C# Language Specification (ECMA-334)** and **Microsoft Learn** (C# 14 / .NET 10 and C# 15 / .NET 11).

## 1. Names and Bindings

### 1.1 Variable Attributes & C# Naming Rules

In imperative languages, a variable abstracts a memory cell and is characterized by six attributes:

| Attribute | Concept | C# Behavior |
| :--- | :--- | :--- |
| **Name** | Identifier referencing a variable | Letters, digits, `_`, or Unicode letter/digit/connecting characters; `@` prefix enables verbatim names |
| **Address** *(l-value)* | Memory location bound to the variable | Stack slot or managed heap address; reference variables can **alias** the same heap object |
| **Value** *(r-value)* | Contents stored in that memory cell | Value types store data directly; reference types store a reference to a heap object |
| **Type** | Allowed value range and operations | Statically checked at compile time; `bool` cannot be converted to `int` (unlike C/C++) |
| **Lifetime** | Duration bound to a storage cell | Static, stack-dynamic, or garbage-collected managed heap |
| **Scope** | Statements where the name is visible | Static (lexical) block scope inside enclosing `{ }` braces |

**Identifier & Special-Word Rules:**

| Design Issue | C# Rule | Example / Note |
| :--- | :--- | :--- |
| **Valid Form & Length** | Must start with a letter or `_`; **no fixed length limit**, all characters significant | `totalScore`, `_workerQueue` (`__` avoided — reserved for compiler-generated names) |
| **Case Sensitivity** | **Case-sensitive** (`Count` ≠ `count`) | `int count = 1; int Count = 2;` (distinct variables) |
| **Reserved Words** | Cannot be used as ordinary identifiers | `class`, `int`, `return`, `static`, `const`, `readonly`, `if` |
| **Verbatim Prefix (`@`)** | Escapes a reserved keyword for interop (`@` is not part of the name) | `string[] @for = ["Alice", "Bob"];` *(avoid outside interop)* |
| **Contextual Keywords** | Special only in specific syntax positions; legal as identifiers elsewhere | `var`, `value`, `get`, `set`, `partial`, `where`, `extension` |
| **Conventions** *(style only)* | Not compiler-enforced, recommended by .NET docs | `PascalCase` (types/methods), `I` prefix (interfaces), `camelCase` (locals), `_camelCase` (private fields) |

### 1.2 Binding Time, Storage Lifetime & Scope

* **Binding & Binding Time:** C# prioritizes **early (static) binding** for safety and performance—binding operators/keywords at *language design*, variable types and `const` values at *compile time*, external assemblies at *link/load time*, and `readonly` fields or local storage slots at *run time*.
* **Storage Categories (Lifetime):**
  * **Static:** `static` fields belong to the type itself (accessible even with no object instance) and remain allocated for the life of the app.
  * **Stack-Dynamic:** Default for local variables and parameters; allocated on method entry (enabling recursion) and freed on return.
  * **Heap-Dynamic (Managed):** Class instances created with `new` live on the managed heap and are automatically reclaimed by the **.NET Garbage Collector (GC)**, eliminating manual `delete`.
* **Scope Rules vs. Lifetime:** C# uses **static (lexical) scope**. Local variables apply to their whole enclosing block (must be declared before use), `for`-header variables stay scoped to the loop, and inner blocks **cannot hide (shadow)** an outer local variable in the same method (`CS0136`). Crucially, **scope ≠ lifetime**: when Method A calls Method B, A's stack-dynamic local stays *alive* in memory even though it is temporarily *out of scope*.

### 1.3 Standalone Proof Snippets

**A. Binding Times, Storage Lifetimes & Scope (`NamesBindingsLab.cs`)**

```csharp
using System;

public class Config
{
    public const int MaxRetries = 3;                          // Compile-time constant (implicitly static)
    public static readonly TimeSpan Timeout =                 // Shared run-time constant
        TimeSpan.FromSeconds(30);
    private readonly Guid _instanceId = Guid.NewGuid();       // Per-instance run-time constant
    private static int _totalCreated;                         // Static lifetime (shared across instances)

    public Config() => _totalCreated++;

    public void Inspect()
    {
        int localCounter = 10;        // Explicit static type; stack-dynamic local (method scope)
        var inferred = "C#";          // Compile-time type inference → System.String
        dynamic flexible = 42;        // Deferred run-time binding
        flexible = "Now a string";    // Legal only because of 'dynamic'

        string[] @for = ["Ada", "Lin"]; // Verbatim identifier escaping reserved word 'for'
        Console.WriteLine($"{_instanceId} | {localCounter} | {inferred} | {flexible} | {@for[0]}");
    }
}
# Basic Elements of C#

This page investigates C#'s core language elements using standalone proof snippets grounded in the **C# Language Specification (ECMA-334, 7th Edition, December 2023 / ISO/IEC 23270)** and **Microsoft Learn** (separate from the Sample Application section).

> **Execution Note:** All proof snippets below run as single-file programs using `dotnet run <filename>.cs` (.NET 10 SDK or later, no `.csproj` required).

## 1. Names and Bindings

A variable abstracts a memory cell and is described by six attributes: **Name**, **Address**, **Value**, **Type**, **Lifetime**, and **Scope**.

### 1.1 Name

Rules for naming identifiers in C#:

* Must start with a **letter** or **underscore (`_`)**; digits are allowed after the first character.
* Must **not** contain spaces or symbols (such as `$` or `-`), except `@` as a verbatim keyword-escape prefix.
* **No fixed character length limit**—all characters are significant.
* **Case-sensitive** (`name` and `NAME` are distinct variables).
* **Cannot be a reserved word** unless prefixed with `@` (avoid outside interop).

| Allowed Names | Not Allowed Names | Reason Rejected |
| :--- | :--- | :--- |
| `fname` | `1fname` | Starts with a digit |
| `fname1` | `$fname` | Invalid symbol (`$`) |
| `f1name` | `f$name` | Invalid symbol (`$`) |
| `f_name` | `f name` | Contains whitespace |
| `_count` | `class` | Reserved word |

Examples of reserved words in C# are:

<table style="width: 100%; border-collapse: collapse; margin: 12px 0 6px 0; border: 1px solid #d0d7de;">
  <tr>
    <td style="width: 25%; padding: 10px 14px; border-right: 1px solid #d0d7de; vertical-align: top; line-height: 1.9;"><code>class</code><br><code>struct</code><br><code>const</code><br><code>void</code></td>
    <td style="width: 25%; padding: 10px 14px; border-right: 1px solid #d0d7de; vertical-align: top; line-height: 1.9;"><code>bool</code><br><code>int</code><br><code>double</code><br><code>string</code></td>
    <td style="width: 25%; padding: 10px 14px; border-right: 1px solid #d0d7de; vertical-align: top; line-height: 1.9;"><code>if</code><br><code>else</code><br><code>for</code><br><code>while</code></td>
    <td style="width: 25%; padding: 10px 14px; vertical-align: top; line-height: 1.9;"><code>true</code><br><code>false</code><br><code>null</code><br><code>return</code></td>
  </tr>
</table>
<p style="text-align: center; font-size: 0.85em; opacity: 0.75; margin-top: 4px;">Source: Microsoft Learn — C# Keywords</p>

Programmers can name their variables however they want as long as they follow the rules. However, it is advisable to use short, meaningful, and descriptive names—such as `studentId`, `firstName`, `month1`, or `_count`—and follow C# conventions (`camelCase` for local variables and `PascalCase` for classes and methods).

*(Note: Contextual keywords such as `var`, `get`, `set`, and `where` carry special meaning only in specific syntax and remain valid identifiers elsewhere.)*

**Case Sensitivity Sample:**

<figure style="text-align: center; margin: 16px 0;">
  <img src="images/caseSensitiveCode.png" alt="Case sensitivity source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Case Sensitivity</figcaption>
</figure>

<figure style="text-align: center; margin: 16px 0;">
  <img src="images/caseSensitiveResult.png" alt="Case sensitivity output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Case Sensitivity</figcaption>
</figure>

* **Observation:** Running `dotnet run caseSensitive.cs` prints `Alice` and `Bob` separately, proving that `name` and `NAME` are treated as two distinct identifiers bound to separate memory cells.

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

---

---

### 1.2 Address

The **address** is the memory location (or *l-value*) bound to a variable.

| Variable Kind | Examples | What the Variable Cell Stores | Aliasing Mechanism |
| :--- | :--- | :--- | :--- |
| **Value Type** | `int`, `double`, `bool`, `struct` | Actual data directly (typically on the stack) | Explicit `ref` local or parameter |
| **Reference Type** | `class`, `string`, arrays | Reference (pointer) to a managed heap object | Normal assignment (`arr2 = arr1`) |

* **Safe memory rule:** Safe C# blocks raw pointer arithmetic because the Garbage Collector (GC) can relocate heap objects during cleanup. Direct memory address access requires an `unsafe` block.

**Aliasing Sample:**

<figure style="text-align: center; margin: 16px 0;">
  <img src="images/addressAliasCode.png" alt="Address aliasing source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Address &amp; Aliasing</figcaption>
</figure>

<figure style="text-align: center; margin: 16px 0;">
  <img src="images/addressAliasResult.png" alt="Address aliasing output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Address &amp; Aliasing</figcaption>
</figure>

* **Observation:** Modifying `copyX` leaves `x` unchanged because it holds a separate copy, while modifying `aliasX` updates `x` at the same address. Likewise, `arr2[0] = 99` updates `arr1[0]` and `ReferenceEquals` returns `True`, proving both names alias the same heap object.

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

<figure style="text-align: center; margin: 16px 0;">
  <img src="images/addressAliasCode.png" alt="Address aliasing source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Address Aliasing</figcaption>
</figure>
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/addressAliasResult.png" alt="Address aliasing output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Address Aliasing</figcaption>
</figure>


* **Observation:** Even though `a` and `b` hold the same value (`10`), they occupy distinct memory addresses.

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

---

### 1.3 Value

The **value** is the contents of the memory cell associated with a variable (its *r-value*), interpreted according to its type.

* **Definite Assignment Rule:** Local variables are **not** automatically zero-initialized. Reading a local variable before assigning it triggers compile-time error **`CS0165`** (*Use of unassigned local variable*).
* **Default Initialization for Fields & Arrays:** Class/struct fields and array elements are automatically initialized to their type's `default` value (`0` for numeric types, `false` for `bool`, `null` for reference types).
* **Named Constants (`const` vs. `readonly`):**

| Modifier | Binding Time | Allowed Types | Reassignment Rule |
| :--- | :--- | :--- | :--- |
| `const` | **Compile time** (inlined into callers) | Primitives, enums, `string`, or `null` | Must be initialized at declaration; cannot change |
| `readonly` | **Run time** | Any value or reference type (e.g., `DateTime`, arrays) | Assignable at declaration or inside a constructor only |

> **Important Note on `readonly` Reference Types:** `readonly` prevents replacing the *reference* itself, not mutating the internal contents of the referenced object (e.g., array elements).

**Value, Default Initialization & Constants Proof (`valueRules.cs`):**

```csharp
const int MaxRetries = 3; // Compile-time constant
var cfg = new Config(8080);
Console.WriteLine($"MaxRetries={MaxRetries}, Port={cfg.Port}, DefaultCount={cfg.DefaultCount}");

// Uncommenting the two lines below triggers compile error CS0165:
// int unassigned;
// Console.WriteLine(unassigned);

class Config
{
    public readonly int Port; // Runtime constant (set in constructor)
    public int DefaultCount;  // Automatically initialized to 0
    public Config(int port) => Port = port;
}
```

* **Expected Output:** `MaxRetries=3, Port=8080, DefaultCount=0`

<!-- Uncomment after saving screenshots into images/
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/valueRulesCode.png" alt="Value rules source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Value, Defaults &amp; Constants</figcaption>
</figure>
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/valueRulesResult.png" alt="Value rules output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Value, Defaults &amp; Constants</figcaption>
</figure>
-->

* **Observation:** `MaxRetries` is substituted at compile time, `Port` is bound at construction time, and `DefaultCount` defaults to `0`, whereas an unassigned local is rejected at compile time (`CS0165`).

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

---

### 1.4 Type

A variable's **type** determines the set of legal values it can hold, its storage representation, and the operations permitted on it.

* **Static & Strongly Typed:** Types are checked at compile time. Safe widening conversions (e.g., `int` → `double`) happen implicitly, while potentially lossy narrowing conversions (e.g., `double` → `int`) require an explicit cast.
* **`var` vs. `dynamic`:**
  * `var` is **compile-time type inference**—the variable remains statically typed once inferred from its initializer.
  * `dynamic` bypasses compile-time type checking and defers member/type resolution to **run time**.
* **Nullability:** Non-nullable value types cannot hold `null` unless declared nullable with `T?` (e.g., `int?`). In modern .NET SDKs with nullable reference types enabled, `string` and `string?` let the compiler warn against unintended `null` dereferences.

**Type Binding Proof (`typeBinding.cs`):**

```csharp
var count = 42;            // Statically typed as Int32 (not dynamic)
double ratio = count;      // Implicit widening conversion
int truncated = (int)3.9;  // Explicit narrowing cast -> 3
int? optional = null;      // Nullable value type

dynamic flex = "hello";    // Bound at run time (String)
flex = 100;                // Rebound at run time (Int32)

Console.WriteLine($"count: {count.GetType().Name}, ratio: {ratio}, truncated: {truncated}, optional: {optional?.ToString() ?? "null"}");
Console.WriteLine($"flex: {flex} ({flex.GetType().Name})");
```

* **Expected Output:**
  * `count: Int32, ratio: 42, truncated: 3, optional: null`
  * `flex: 100 (Int32)`

<!-- Uncomment after saving screenshots into images/
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/typeBindingCode.png" alt="Type binding source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Type Binding</figcaption>
</figure>
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/typeBindingResult.png" alt="Type binding output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Type Binding</figcaption>
</figure>
-->

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

---

### 1.5 Lifetime

The **lifetime** of a variable is the time span during which it is bound to a specific memory cell—from allocation until reclamation.

| Storage-Binding Category | C# Construct | Allocation & Deallocation |
| :--- | :--- | :--- |
| **Static** | `static` fields | Allocated when the type is initialized; persists until the application ends |
| **Stack-dynamic** | Local variables & parameters (value types; qualifying non-escaping items) | Allocated on method/block entry; freed automatically on exit *(Note: .NET 10+ JIT can also stack-allocate qualifying small arrays and local struct-referenced objects via escape analysis)* |
| **Explicit heap-dynamic** | Objects & arrays created with `new` | Explicitly allocated on the managed heap with `new`; **automatically reclaimed** by the Garbage Collector (no manual `free`/`delete`) |
| **Implicit heap-dynamic** | Boxing (`object o = 42;`), `dynamic`, strings | Heap storage allocated/rebound implicitly during execution |

*(Note: `const` values are folded directly at compile time and do not occupy a runtime storage cell.)*

**Lifetime Proof (`lifetimeDemo.cs`):**

```csharp
for (int i = 0; i < 3; i++)
{
    Counter.Tick();
}

class Counter
{
    private static int s_total = 0; // Static lifetime: persists across calls

    public static void Tick()
    {
        int localCount = 0;         // Stack-dynamic lifetime: recreated each call
        s_total++;
        localCount++;
        var temp = new int[2];      // Explicit heap-dynamic (reclaimed by GC)
        temp[0] = s_total;
        Console.WriteLine($"s_total={s_total}, localCount={localCount}, temp[0]={temp[0]}");
    }
}
```

* **Expected Output:**
  * `s_total=1, localCount=1, temp[0]=1`
  * `s_total=2, localCount=1, temp[0]=2`
  * `s_total=3, localCount=1, temp[0]=3`

<!-- Uncomment after saving screenshots into images/
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/lifetimeDemoCode.png" alt="Lifetime demo source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Variable Lifetime</figcaption>
</figure>
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/lifetimeDemoResult.png" alt="Lifetime demo output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Variable Lifetime</figcaption>
</figure>
-->

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>

---

### 1.6 Scope

The **scope** of a variable is the region of source statements in which that variable is visible and can be referenced.

* **Static (Lexical) Scoping:** C# determines scope solely from the nested source-code hierarchy (`namespace` → `class`/`struct` → method → `{ block }`), never from runtime call chains.
* **Shadowing Rules:**
  * **Nested local blocks cannot shadow** an enclosing local variable or parameter—doing so raises compile-time error **`CS0136`**.
  * **Locals/parameters can shadow class fields**; qualify the hidden field with `this.` (or the class name for `static` fields).
  * **Sibling blocks** (e.g., two sequential `for` loops) have non-overlapping scopes, so reusing the same identifier (such as `i`) is valid.

**Scope & Shadowing Proof (`scopeRules.cs`):**

```csharp
var demo = new ScopeDemo();
demo.Show();

class ScopeDemo
{
    private int value = 100; // Class (instance) scope

    public void Show()
    {
        int value = 20;      // Shadows field 'this.value' (allowed)
        Console.WriteLine($"Local value = {value}, Field this.value = {this.value}");

        // Uncommenting below triggers CS0136 (cannot shadow enclosing local):
        // if (true) { int value = 5; }

        for (int i = 0; i < 1; i++) Console.WriteLine($"Loop 1 i = {i}");
        for (int i = 10; i < 11; i++) Console.WriteLine($"Loop 2 i = {i}"); // Sibling scope: allowed
    }
}
```

* **Expected Output:**
  * `Local value = 20, Field this.value = 100`
  * `Loop 1 i = 0`
  * `Loop 2 i = 10`

<!-- Uncomment after saving screenshots into images/
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/scopeRulesCode.png" alt="Scope rules source code" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Code — Scope &amp; Shadowing</figcaption>
</figure>
<figure style="text-align: center; margin: 16px 0;">
  <img src="images/scopeRulesResult.png" alt="Scope rules output" style="display: block; margin: 0 auto; max-width: 100%;">
  <figcaption style="margin-top: 6px; font-size: 0.9em; font-style: italic; opacity: 0.8;">Sample Output — Scope &amp; Shadowing</figcaption>
</figure>
-->

<p style="text-align: right; font-style: italic; opacity: 0.8; margin-top: 12px;">— Low Zhen Qi</p>
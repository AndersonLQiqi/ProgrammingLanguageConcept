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

**Reserved vs. Contextual Keywords:** C# defines **77 reserved keywords** (such as `class`, `int`, and `for`) that cannot be used as identifiers unless prefixed with `@` (e.g., `@class`). It also defines **contextual keywords** (such as `from`, `where`, `get`, `field`, and `extension`) that have special meaning only in specific syntactic positions and remain valid identifiers elsewhere.

**Naming Conventions (Non-enforced Style):** Microsoft Learn recommends `PascalCase` for types, namespaces, and public members, `camelCase` for local variables and parameters, and a leading underscore (`_`) for private/internal non-constant instance fields. Avoid double underscores (`__`), which are reserved for compiler-generated identifiers.

**Case Sensitivity Sample:**

![Case sensitivity source code](caseSensitiveCode.png)

![Case sensitivity output](caseSensitiveResult.png)

* **Observation:** Running `dotnet run caseSensitive.cs` prints `Alice` and `Bob` separately, proving that `name` and `NAME` are treated as two distinct identifiers bound to separate memory cells.

---

### 1.2 Address

The **address** is the memory location (or *l-value*) associated with a variable.

* **Value types** (e.g., `int`, `double`, `bool`, `struct`) store their data directly inside the variable's memory cell (typically on the stack for local variables, or inline inside a containing object).
* **Reference types** (e.g., `class`, `string`, arrays) store a **reference** to an object allocated on the managed heap.
* **Aliasing:** Assigning one reference variable to another copies the reference, creating two names (**aliases**) that point to the same heap object. For value types, `ref` locals/parameters explicitly alias another variable's memory location.
* **Managed Memory Restriction:** Safe C# prevents arbitrary pointer arithmetic because the Garbage Collector (GC) may relocate heap objects. Raw stack/pinned addresses require an `unsafe` block.

**Aliasing Proof (`addressAlias.cs`):**

```csharp
// Value-type aliasing with a ref local
int x = 10;
ref int aliasX = ref x;
aliasX = 25;
Console.WriteLine($"x = {x}, aliasX = {aliasX}");

// Reference-type aliasing (two names, one heap object)
int[] arr1 = { 1, 2, 3 };
int[] arr2 = arr1;
arr2[0] = 99;
Console.WriteLine($"arr1[0] = {arr1[0]}, Same object? {ReferenceEquals(arr1, arr2)}");
```

* **Expected Output:**
  * `x = 25, aliasX = 25`
  * `arr1[0] = 99, Same object? True`
* *(Optional — Raw Address Inspection with `unsafe`)*:

```csharp
#:property AllowUnsafeBlocks=true
int a = 10;
int b = 10;
unsafe
{
    Console.WriteLine($"&a = 0x{(nuint)(&a):X}");
    Console.WriteLine($"&b = 0x{(nuint)(&b):X}");
}
```

* **Observation:** Even though `a` and `b` hold the same value (`10`), they occupy distinct memory addresses. *(Add your `addressAlias` code & output screenshots here after testing.)*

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
* **Observation:** `MaxRetries` is substituted at compile time, `Port` is bound at construction time, and `DefaultCount` defaults to `0`, whereas an unassigned local is rejected at compile time (`CS0165`). *(Add your `valueRules` code & output screenshots here after testing.)*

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
* *(Add your `typeBinding` code & output screenshots here after testing.)*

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
* *(Add your `lifetimeDemo` code & output screenshots here after testing.)*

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
* *(Add your `scopeRules` code & output screenshots here after testing.)*
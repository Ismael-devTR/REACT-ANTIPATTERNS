# React useState Anti-Patterns Refactor

A hands-on exercise demonstrating how to identify and fix common `useState` anti-patterns in React with TypeScript.

## The Problem

A user registration form was intentionally built with **29 individual `useState` calls** — one for each form field, one for each validation error, and scattered UI state. This is a common anti-pattern in React codebases that leads to:

- Unnecessary re-renders
- Unmaintainable code that grows linearly with every new field
- Painful reset logic (23 setter calls just to clear the form)
- Impossible state combinations (e.g. `isSubmitting: true` + `submitSuccess: true`)
- Duplicated `onChange` handlers across every input

## The Refactor

| Metric | Before | After | Improvement |
|---|---|---|---|
| `useState` calls | 29 | 6 | -79% |
| Setter calls in reset | 23 | 3 | -87% |
| `onChange` handlers | 15 inline | 1 generic | -93% |
| Impossible states | Possible | Prevented | Union type |

### What was done

**1. Consolidated form fields into a single state object**
- 15 individual `useState` (firstName, lastName, email...) replaced with one `useState<User>` object
- Initial state extracted as a constant outside the component for clean resets

**2. Consolidated validation errors into a single state object**
- 7 individual error `useState` replaced with one `useState<ValidationErrors>({})`
- Validation builds a single errors object and sets it in one call
- Reset is just `setErrors({})`

**3. Replaced submission booleans with a union type**
- `isSubmitting`, `submitSuccess`, `submitError` replaced with `useState<StatusType>("idle")`
- Status type: `"idle" | "submitting" | "success" | "error"`
- Prevents impossible state combinations

**4. Created a generic onChange handler**
- One `handleChange` function using `e.target.name` for all inputs
- No need to write a new handler when adding fields

**5. Eliminated `isValid` tracking variable**
- Validation return based on `Object.keys(newErrors).length === 0`

### Key Takeaways

- **Group state that changes together** or represents the same concept
- **Keep state separate** when pieces are genuinely independent (e.g. `activeSection`, `formTouched`)
- **Use union types** for mutually exclusive states instead of multiple booleans
- **Use `e.target.name`** to create generic handlers instead of per-field callbacks
- **Extract initial state as constants** outside the component for clean resets
- Adding a new field now requires **zero new useState calls**

## Tech Stack

- React 19
- TypeScript
- Vite

## Getting Started

```bash
npm install
npm run dev
```

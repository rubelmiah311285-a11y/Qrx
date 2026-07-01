---
name: Array.isArray hook guard
description: customFetch returns null for HTTP 304 responses; hook data typed as T[] can be null at runtime, causing .map/.filter crashes
---

## Rule
Never use `data?.map(...)` on TanStack Query hook data in this project. Always guard with `Array.isArray`:

```tsx
// WRONG — crashes when 304 returns null that slips through ?.
{countries?.map(c => <Item key={c.id} />)}

// CORRECT
{(Array.isArray(countries) ? countries : []).map(c => <Item key={c.id} />)}
```

**Why:** `customFetch` (in `lib/api-client-react/src/custom-fetch.ts`) includes 304 in `NO_BODY_STATUS` and returns `null` for those responses. TanStack Query can store `null` as `data`. Optional chaining `?.` only skips on `null`/`undefined` — but `null?.map` evaluates to `undefined`, and then calling `undefined(fn)` throws "is not a function". The `Array.isArray()` guard makes the component resilient regardless of cache state.

**How to apply:** Any JSX or logic that calls `.map`, `.filter`, `.find`, `.some`, or `.reduce` on data returned from a `useList*` / `useGet*` hook must use `Array.isArray(data) ? data : []` instead of `data ?? []` or `data?.`.

**Fixed files (reference):** PublicLayout (menuItems), HomePage (departments, countries), DoctorRegisterPage (departments), DoctorsPage (countries, cities, departments), DoctorProfilePage (departments).

# Smarter Technologies — Robotic Automation Factory

A package sorting function for a robotic arm that dispatches packages to the correct stack based on their volume and mass.

## Problem

Given a package's width, height, length (cm), and mass (kg), classify it into one of three stacks:

| Stack | Condition |
|---|---|
| **STANDARD** | Neither bulky nor heavy |
| **SPECIAL** | Bulky **or** heavy (but not both) |
| **REJECTED** | Both bulky **and** heavy |

### Definitions

- **Bulky**: volume >= 1,000,000 cm³, or any single dimension >= 150 cm
- **Heavy**: mass >= 20 kg

## Solution

**Language**: TypeScript

The `sort(width, height, length, mass)` function uses an ordered `Map<Resolution, boolean>` to evaluate conditions in priority order — `REJECTED` first, then `SPECIAL`, then `STANDARD` — returning the first match.

## Run

```bash
npx ts-node smarter-technologies-robotic-automation-factory.ts
```

## Test Cases

The `main()` function includes inline assertions covering:

- **STANDARD** — small/light packages, values just under thresholds
- **SPECIAL (bulky)** — volume >= 1M, single dimension >= 150
- **SPECIAL (heavy)** — mass >= 20 with small dimensions
- **REJECTED** — both conditions met
- **Edge cases** — exact boundary values (100x100x100, mass=20, dimension=150, zeros)

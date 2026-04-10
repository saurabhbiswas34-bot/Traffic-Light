# Pedestrian Traffic Light (React)

A React app that simulates a pedestrian-style traffic light cycle.

## UI Screenshot

> Save your app screenshot as `ui-screenshot.png` in the project root to display it below.

![Pedestrian Traffic Light UI](./ui-screenshot.png)

## Problem Statement

Build a traffic light with the following behavior:

- A button starts the light cycle.
- Multiple clicks while running must not speed up or restart the cycle.
- The cycle should run once and then stop automatically.
- The user can start another cycle only after the current one has finished.

## Features

- Start button: `Start crossing cycle`
- Default idle color: `red`
- One full sequence per click (`red -> green -> yellow -> red`)
- Click protection while cycle is active
- Accessible status via `aria-label` and `aria-live`

## Tech Stack

- React
- Vite
- Vitest + Testing Library

## Project Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Test Cases

Run all tests:

```bash
npm run test
```

Watch mode:

```bash
npm run test:watch
```

Covered behaviors:

- Initial light is rendered correctly.
- Cycle starts only on button click.
- Repeated clicks while running do not accelerate transitions.
- Cycle stops after one full loop and start button becomes active again.

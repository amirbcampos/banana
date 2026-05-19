# Contributing to Banana Land

Thanks for wanting to contribute! Here's how to get started.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/<your-username>/banana.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b my-feature`

## Development

```bash
npm run dev   # start dev server
npm run lint  # check for lint errors
npm run build # verify the production build works
```

## Submitting Changes

1. Make sure `npm run lint` and `npm run build` both pass
2. Commit with a clear message describing what changed and why
3. Push your branch and open a Pull Request against `main`
4. Fill in the PR template — describe what you changed and how to test it

## Reporting Bugs

Open an issue using the **Bug Report** template. Include:
- Steps to reproduce
- Expected vs. actual behaviour
- Browser and OS

## Suggesting Features

Open an issue using the **Feature Request** template with a clear description of the idea and why it fits the project.

## Code Style

- Keep it simple — this is a fun demo project, not an enterprise app
- No new dependencies without discussion
- CSS animations should follow the existing pattern (keyframes in App.css, custom properties for theming)

## Code of Conduct

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) in all interactions.

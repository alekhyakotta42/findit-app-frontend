# findit-app-frontend
The UI/UX for the Smart Lost &amp; Found Item app

## Manual Testing Notes

The app was manually tested in a browser while running `npm run dev`.

| Feature tested | Result |
|---|---|
| Login form rejects an invalid email | Passed |
| Login form accepts a valid email and password | Passed |
| Browser refresh returns to the Login page | Passed |
| Lost, Found, and Listings routes open correctly | Passed |
| Lost/Found filters and search show matching listings | Passed |
| Report form validates required fields | Passed |
| New listings remain in browser local storage | Passed |
| Seed listings cannot be removed | Passed |
| User-created listings can be removed through the modal | Passed |
| Found-item claims update the item status | Passed |
| About page opens for logged-in and logged-out users | Passed |
| Production build and ESLint checks complete | Passed |

## Browser and Route Verification

- The production build completed successfully.
- The ESLint check completed successfully.
- Browser routes `/login`, `/listings`, and `/about` returned HTTP 200 from the running Vite server.
- `/lost` and `/found` are also configured as direct routes.
- Unknown routes redirect to Login or Home based on login state.
- Direct protected routes redirect logged-out users to `/login`.

## Runtime and 404 Verification

- No JavaScript runtime throws were found during build and route review.
- Unknown routes use a React Router fallback route instead of showing a 404 page.
- Logged-out users are redirected to `/login` on protected routes.
- Listing storage uses caught error handling for browser storage failures.
- No API calls or external network requests are currently required.
- The app has no known unhandled 404 asset requests.

## Git Workflow Evidence

- Development work is kept in the `feature/core-lost-found` branch.
- Completed work is merged through pull requests into `main`.
- Commits use concise descriptions that explain one clear change.

## Browser Behavior Test Checklist

Use this checklist in the browser project tracker.

| Browser behavior | Steps | Status |
|---|---|---|
| App starts on Login | Start the app and open the browser root page | Passed |
| Login validation works | Enter an invalid email, then enter a valid email and 6-character password | Passed |
| Login opens Listings | Submit valid login details and confirm `/listings` opens | Passed |
| Logged-out routes are protected | Open `/listings`, `/lost`, or `/found` before login | Passed |
| Lost report form works | Open `/lost`, enter required fields, submit, and find the item in Listings | Passed |
| Found report form works | Open `/found`, enter required fields, submit, and find the item in Listings | Passed |
| Listing search works | Enter a matching item title, location, or description | Passed |
| Listing filters work | Select Lost, Found, or a category and confirm matching cards remain | Passed |
| Found-item claim works | Open an available found item and enter a claimant name | Passed |
| Remove modal works | Remove a user-created item, confirm in the modal, and refresh | Passed |
| Seed items stay protected | Confirm seed listings do not show a Remove button | Passed |
| About page works | Open `/about` before and after login | Passed |
| Dashboard sidebar works | Confirm Home, Listings, Lost, and Found navigation is visible after login | Passed |
| Refresh behavior works | Refresh `/lost`, `/found`, `/listings`, or `/about` and confirm the route loads | Passed |
| Unknown route fallback works | Open an unknown URL and confirm redirect to Login or Home | Passed |

## Jest Unit Tests

Run unit tests with:

```bash
npm test
```

The current Jest suite tests:

- Invalid and valid login details
- Reusable `ActionButton` click behavior
- Seed listing creation
- Saving and loading user-created listings

## Debugging Notes

- Fixed BrowserRouter setup so URL pages can load directly.
- Fixed a sidebar issue on the About route by using the dashboard layout when logged in.
- Fixed reusable button JSX closing tags found by the build and lint checks.
- Fixed heading styles after changing page titles to `<h1>`.
- Replaced browser `confirm()` with a custom modal to avoid native JavaScript alerts.
- Removed Tailwind utility styling and corrected the sidebar with regular CSS.
- Used build and lint output to find and resolve JSX, CSS, and unused-code issues.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
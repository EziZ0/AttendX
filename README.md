# Meetings Portal - UUI prototype

A clickable, front-end-only prototype built with the real EPAM UUI components (`@epam/uui` 6.5.5) and the **Promo** theme. There is no backend and nothing is saved; every screen reads from static data in `src/data.ts`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run preview    # serve the production build
```

The theme loads Source Sans Pro from EPAM's CDN, so the first load needs network access. Without it the UI falls back to a system font.

## How to review it

Open the app and you land on the **prototype index**, which links every screen and every state.

Each screen also has a **Prototype state** bar at the bottom. The selected state is stored in the URL (`?state=...`), so any state can be linked or screenshotted directly, e.g. `#/meetings/new?state=conflict`.

## Screens and states

| Area | Screen | States |
|---|---|---|
| Authentication | Sign in | empty, filled, field errors, wrong credentials, account locked, submitting, server error |
| | Forgot password | empty, filled, invalid email, sending, link sent, server error |
| | Reset password | empty, weak, mismatch, saving, success, link expired |
| | SSO redirect | redirecting, failed, no access |
| Host | Dashboard | default, loading, empty, error |
| Employee | Dashboard | default, loading, empty, error |
| Meetings | List | default, loading, no meetings, no results, error |
| | New / edit | empty, filled, validation errors, room conflict, saving, saved, server error |
| | Details | default, loading, not found, cancel dialog, cancelled |
| Meeting rooms | List and availability (`?tab=availability`) | default, loading, no rooms, no results, error |
| | New / edit | empty, filled, validation errors, duplicate name, saving, saved, server error, delete dialog, delete blocked |
| Participants | List | default, loading, empty, no results, error, rows selected, invite dialog, invalid emails, sending, partial failure, sent |

## UUI components used

`MainMenu`, `Button`, `LinkButton`, `IconButton`, `TextInput`, `SearchInput`, `TextArea`, `NumericInput`, `DatePicker`, `TimePicker`, `PickerInput`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `MultiSwitch`, `LabeledInput`, `Tabs`, `DataTable`, `Paginator`, `Panel`, `Alert` (`ErrorAlert`, `WarningAlert`, `SuccessAlert`), `Badge`, `Tag`, `StatusIndicator`, `ProgressBar`, `Avatar`, `AvatarStack`, `Spinner`, `TextPlaceholder`, `Dropdown` and menu parts, and the modal parts (`ModalBlocker`, `ModalWindow`, `ModalHeader`, `ModalFooter`).

Page layout, cards and wireframes use a small stylesheet (`src/app.css`) that reads the Promo theme's CSS variables.

## Notes

- Validation, loading and error UI follows the UUI guidelines: inline errors replace helper text under the field, skeletons for page loads, spinners for actions, empty states that say what is missing and offer the next step.
- UUI logs one console notice, `[RouterContext] there is not Router Adapter provided`. It is harmless: navigation uses react-router, not UUI's `link` props.
- The invite dialog really parses the typed addresses, and the password rules and strength meter react to the typed value. Everything else is static.

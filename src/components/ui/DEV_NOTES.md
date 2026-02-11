# UI Library — Components, Props & Variants

All components use **CSS Modules** and **design tokens only** (no hardcoded colors, spacing, or typography). A11y baseline: focus, ARIA, keyboard where applicable.

---

## 1. Button

- **Props:** `variant`, `size`, `leftIcon`, `rightIcon`, `isLoading`, `fullWidth`, `className`, `children`, plus native button/anchor props. Use `href` for link-style (renders `<a>`).
- **Variants:** `primary` | `secondary` | `tertiary` | `ghost` | `link`
- **Sizes:** `sm` | `md` | `lg`
- **Slots:** `leftIcon`, `rightIcon` (ReactNode). Hidden when `isLoading`.
- **States:** `isLoading` (spinner, `aria-busy`), `fullWidth` (width 100%), `disabled` / `aria-disabled` for links.

---

## 2. Link

- **Props:** `href`, `variant`, `external`, `className`, `children`, plus anchor props.
- **Variants:** `default` | `subtle` | `inverse`
- **Behavior:** Internal routes use Next.js `Link`; `external` or `href` starting with `http`/`//` render `<a target="_blank" rel="noopener noreferrer">`.

---

## 3. Container

- **Props:** `size`, `as`, `className`, `children`, plus div/section/article props.
- **Sizes:** `sm` | `md` | `lg` | `xl` (maps to container tokens).
- **As:** `div` | `section` | `article` | `main`
- **Layout:** Max-width + horizontal padding from section-padding tokens; responsive at 768 / 1024.

---

## 4. Stack

- **Props:** `direction`, `gap`, `align`, `justify`, `as`, `className`, `children`.
- **Direction:** `vertical` | `horizontal`
- **Gap:** `xs` | `sm` | `md` | `lg` | `xl` (gap tokens)
- **Align:** `start` | `center` | `end` | `stretch` | `baseline`
- **Justify:** `start` | `center` | `end` | `between` | `around` | `evenly`
- **As:** `div` | `section` | `article`

---

## 5. Grid

- **Props:** `columns`, `columnsSm`, `columnsMd`, `columnsLg`, `gap`, `as`, `className`, `children`.
- **Columns:** 1–12 (base and responsive). Use `columnsSm`/`columnsMd`/`columnsLg` for breakpoints 360 / 768 / 1024.
- **Gap:** `xs` | `sm` | `md` | `lg` | `xl`
- **As:** `div` | `section` | `article`

---

## 6. Card

- **Props:** `variant`, `padding`, `as`, `className`, `children`.
- **Variants:** `base` | `raised` | `outline`
- **Padding:** `sm` | `md` | `lg`
- **As:** `div` | `article` | `section`

---

## 7. Badge

- **Props:** `variant`, `className`, `children`.
- **Variants:** `neutral` | `brand` | `success` | `warning` | `danger`

---

## 8. Typography

**Heading**

- **Props:** `level` (1–6), `size` (xs–4xl), `tone`, `align`, `clampLines`, `as`, plus heading attributes.
- **Tone:** `primary` | `secondary` | `muted` | `inverse`
- **Align:** `start` | `center` | `end`
- **clampLines:** number → `-webkit-line-clamp` + overflow hidden.

**Text**

- **Props:** `size`, `tone`, `align`, `clampLines`, `as` (`p`|`span`), `muted` (shortcut for tone muted), plus paragraph/span attributes.
- **Tone / align / clampLines:** same as Heading.

**Overline**

- **Props:** `tone`, `className`, `children`. Small uppercase label.

---

## 9. FormField

- **Props:** `label`, `hint`, `error`, `required`, `id`, `children`.
- **Behavior:** Wraps a single control; injects `id`, `aria-describedby` (hint + error), `aria-invalid`, `aria-required`. Renders label (with `*` when required), hint, error (role="alert").

---

## 10. Input

- **Props:** `label`, `hint`, `error`, `required`, `id`, plus native input props (except `size`). Uses FormField.
- **Styling:** Tokens for background, border, text, placeholder, focus ring.

---

## 11. Textarea

- **Props:** `label`, `hint`, `error`, `required`, `id`, plus native textarea props. Uses FormField.

---

## 12. Select

- **Props:** `label`, `hint`, `error`, `required`, `id`, `options` (array of `{ value, label, disabled? }`), `placeholder`, plus native select props. Uses FormField.

---

## 13. Checkbox

- **Props:** `label`, `hint`, `error`, `required`, `id`, plus native checkbox input props. Uses FormField.

---

## 14. Radio

- **Props:** Same as Checkbox; use with the same `name` for a group. Uses FormField.

---

## 15. Switch

- **Props:** Same as Checkbox. Renders as role="switch" (checkbox). Uses FormField. Visual: track + thumb, tokens for on/off and focus.

---

## 16. Accordion

- **Props:** `items` (array of `{ id?, title, children, defaultOpen? }`), `allowMultiple`, `className`.
- **Behavior:** FAQ-ready. Each item: button (trigger) with `aria-expanded`, `aria-controls`; panel with `role="region"`, `aria-labelledby`, `hidden` when collapsed. Only one open at a time unless `allowMultiple`. Keyboard: focus trigger, Enter/Space toggles.

---

## 17. Tabs

- **Props:** `items` (array of `{ id, label, panel }`), `variant`, `defaultValue`, `className`.
- **Variants:** `underline` | `pills`
- **Behavior:** `role="tablist"`, `role="tab"` (aria-selected, aria-controls), `role="tabpanel"` (aria-labelledby, hidden). Keyboard: arrow keys can be added by consumer.

---

## 18. Modal / Dialog

- **Props:** `open`, `onClose`, `title`, `children`, `closeOnOverlayClick`, `closeOnEsc`, `aria-describedby`, `className`.
- **Behavior:** Focus trap inside dialog; `aria-modal="true"`; scroll lock on body when open; ESC closes if `closeOnEsc`; overlay click closes if `closeOnOverlayClick`. Rendered via portal to `document.body`.

---

## 19. Alert

- **Props:** `variant`, `title`, `className`, `children`.
- **Variants:** `info` | `success` | `warning` | `danger`
- **A11y:** `role="alert"` for warning/danger, `role="status"` for info/success.

---

## 20. SkipLink

- **Props:** none (or pass className via wrapper). Renders “Skip to main content” link; visible on focus; targets `#main-content`.

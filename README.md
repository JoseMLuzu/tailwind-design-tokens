# Tailwind Design Tokens

**Tailwind Design Tokens** is a Visual Studio Code extension that allows you to **preview your design token colors** directly in CSS, SCSS, and PostCSS files.  
Perfect for Tailwind projects that want to centralize colors using CSS variables (`--primary`, `--background`, etc.) instead of utility classes like `bg-blue-500`.

---

## 🚀 Features

- Preview HSL colors next to your tokens (`--background: 230 25% 8%`).
- Compatible with Tailwind CSS v4+ and any design token setup.
- Displays a **color swatch on the right** side of the HSL value for quick reference.
- Supports background, text, and button tokens (like `--filter-button`).
- Easy to use: just add your tokens in `:root` and the extension will automatically detect them.

---

## 💻 Installation

1. Clone or download this repository.
2. Open the project in **VS Code**.
3. Press `F5` to launch the **Extension Development Host**.
4. Open any `.css`, `.scss`, or `.postcss` file with your design tokens.
5. You will see a **color swatch on the right** of each token value.

---

## ⚡ Example Usage

```css
:root {
  --background: 230 25% 8%;
  --foreground: 210 40% 98%;
  --primary: 45 100% 51%;
  --filter-button: 0 0% 0%;
}

/* Connect tokens to Tailwind v4 */
@theme {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-primary: hsl(var(--primary));
  --color-filter-button: hsl(var(--filter-button));
}

body {
  @apply bg-background text-foreground;
}
```

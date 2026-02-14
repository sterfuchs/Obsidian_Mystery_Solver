---
confidence: 5
status: Alive
---
# ■ PLUGINS · Plugin & Interactivity Guide

This vault is supercharged with plugins. Here is how to get the most out of them.

## ⚠️ Action Required

I have enabled **Excalidraw** and **Meta Bind** in your settings, but you may need to **install** them if they aren't already.

1. Go to `Settings > Community Plugins > Browse`.
2. Search for `Excalidraw` and `Meta Bind`.
3. Click **Install** for each.

---

## ▸ Excalidraw (The Crazy Wall)

* **Usage**: Drag any note (like a Clue) onto an Excalidraw canvas to create a visual link.
* **Tip**: Use it to draw timelines or map out relationships between suspects.

## ▸ Meta Bind (Interactive Inputs)

* **Usage**: Changes specific inputs in your notes without typing.
* **Example**:
  * Change Status:
  * Rate Confidence: `INPUT[slider(minValue(1), maxValue(10)):confidence]`

## ▸ Templater

* **Configured**: mapped to `_TEMPLATES`.
* **Automation**: Creating a new note in `Library/` will now suggest or apply the Book Dashboard automatically (if configured).

## ▸ QuickAdd (Macro Setup)

To use the "New Investigation" automation:

1. Go to **Settings > QuickAdd**.
2. Click **Manage Macros**.
3. Name it `New Mystery` and click **Add Macro**.
4. Click **Configure**.
5. In "User Scripts", select `CreateInvestigation.js` and click **Add**.
6. Go back to the main QuickAdd menu.
7. Create a new **Macro Choice**: Name it `New Mystery`, select the macro you just made, and click **Add Choice**.
8. **Done!** Now you can run "New Mystery" from the command palette to instantly create a folder + file + template.

---

## ▸ Styling & Theming

### ◆ Style Settings

You can customize the colors and fonts of this vault!

1. Go to **Settings > Style Settings**.
2. Look for **Noir Detective Theme**.
3. You can change:
   * **Accent Color**: Change the red evidence color.
   * **Typewriter Font**: Toggle the classic detective font.

### ◆ Banners

Your book notes now support banners!

1. Install the **Banners** plugin.
2. In your note's frontmatter, you will see `banner: "default_noir.jpg"`.
3. Change this to any image link or file in your vault to set a custom background for the header.

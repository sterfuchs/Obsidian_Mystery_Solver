# ■ MYSTERY TRACKER · Library

> [!tip]
> Welcome to your mystery tracking vault. Start a new investigation below!

## ▸ Detective Stats

```dataviewjs
const books = dv.pages('"Library"').where(p => p.tags && p.tags.includes('book'));
const solved = books.where(p => p.status == 'Finished').length;
const reading = books.where(p => p.status == 'Reading').length;
const total = books.length;

dv.paragraph(`
| **Total Cases** | **Solved** | **Active Search** |
| :---: | :---: | :---: |
| **${total}** | **${solved}** | **${reading}** |
`);
```

## ▸ Active Investigations

*Books you are currently reading.* **[[Reading List|▣ View Reading Board]]**

```dataview
TABLE without id file.link as "Title", author as "Author", date_started as "Started", progress as "Progress"
FROM "Library"
WHERE contains(tags, "book") AND status = "Reading"
SORT date_started DESC
```

## ▸ Case Archive

*Mysteries solved.*

```dataview
TABLE without id file.link as "Title", author as "Author", rating as "Rating", date_finished as "Finished"
FROM "Library"
WHERE contains(tags, "book") AND status = "Finished"
SORT date_finished DESC
```

## ▸ Recent Activity

```dataview
TABLE file.mtime as "Last Modified"
FROM "Library"
SORT file.mtime DESC
LIMIT 5
```

## ▸ Investigation Intensity

```dataviewjs
dv.span("**Daily Activity**")
const calendarData = {
    year: 2026,
    colors: {
        intensity: [
            "#c6e48b",
            "#7bc96f",
            "#239a3b",
            "#196127"
        ],
    },
    entries: []
}

for (let page of dv.pages('"Library"')) {
    calendarData.entries.push({
        date: page.file.mtime.toFormat("yyyy-MM-dd"),
        intensity: 1,
        content: await dv.span(`[](${page.file.name})`), // hover preview
    })
}

if (typeof renderHeatmapCalendar === "undefined") {
    dv.span("**⚠️ Error:** `Heatmap Calendar` plugin is not installed/enabled. Please install it from Community Plugins.");
} else {
    renderHeatmapCalendar(this.container, calendarData)
}
```

---

## ▸ Actions

> [!example] Start a New Book
>
> 1. Create a new folder in `Library/` with the Book Title.
> 2. Create a new note inside that folder with the same name.
> 3. Apply the **Book Dashboard** template.

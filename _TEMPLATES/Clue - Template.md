---
tags:
  - clue
type: Physical
status: Unsolved
location_found:
related_suspects: []
---
# ◆ EVIDENCE · [[<% tp.file.title %>]]

> [!clue] Evidence
> **Type:**
>
> ```meta-bind
> INPUT[select(option(Physical), option(Testimony), option(Document), option(Circumstantial)):type]
> ```
>
> **Status:**
>
> ```meta-bind
> INPUT[select(option(Unsolved), option(Solved), option(Red Herring)):status]
> ```
>
> **Found At:** `=this.location_found`

## ▸ Description

*What exactly is it? Be specific.*

## ▸ Interpretation / Theory

*What does this mean for the case?*

## ▸ Connections

* **Linked Suspects:**

```dataview
LIST FROM "<% tp.file.folder() %>"
WHERE contains(tags, "suspect") AND contains(file.outlinks, this.file.link)
```

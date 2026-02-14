---
tags:
  - book
author:
banner:
status: Reading
rating:
date_started: <% tp.date.now("YYYY-MM-DD") %>
date_finished:
---
# ■ CASE FILE · [[<% tp.file.title %>]]

> [!casefile] Case Info
> **Author:** `=this.author`
> **Status:**
>
> ```meta-bind
> INPUT[select(option(Reading), option(Finished), option(DNQ)):status]
> ```
>
> **Rating:** `INPUT[slider(min(1), max(5)):rating]`
> **Started:** `=this.date_started`
>
> [!example] Visual Board
> **[[Crazy Wall - Template.excalidraw|⊕ Create New Crazy Wall]]** (Rename after creating)

## ▸ Actions

[[Library/<% tp.file.folder() %>/Characters and Suspects/New Suspect|⊕ Add Suspect]] | [[Library/<% tp.file.folder() %>/Clues and Evidence/New Clue|⊕ Add Clue]] | [[Library/<% tp.file.folder() %>/Reading Sessions/New Session|⊕ Log Session]]

---

## ▸ Suspects & Characters

```dataview
TABLE without id file.link as "Name", role as "Role", suspicion_level as "Suspicion"
FROM "<% tp.file.folder() %>"
WHERE contains(tags, "character")
SORT suspicion_level DESC
```

## ▸ Clues & Evidence

```dataview
TABLE without id file.link as "Evidence", type as "Type", related_suspects as "Related To"
FROM "<% tp.file.folder() %>"
WHERE contains(tags, "clue")
SORT type ASC
```

## ▸ Hypotheses

```dataview
TABLE confidence as "Confidence", status as "Status"
FROM "<% tp.file.folder() %>"
WHERE contains(tags, "hypothesis")
SORT confidence DESC
```

## ▸ Timeline

```dataview
TABLE time as "Time", verified as "Verified"
FROM "<% tp.file.folder() %>"
WHERE contains(tags, "event")
SORT date ASC, time ASC
```

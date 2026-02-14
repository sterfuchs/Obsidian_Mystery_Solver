---
title: And Then There Were None
author: Agatha Christie
publishDate: 2019-10-31
totalPage: 116
coverUrl: http://books.google.com/books/content?id=e0sNzwEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api
coverSmallUrl: http://books.google.com/books/content?id=e0sNzwEACAAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api
description:
link: https://books.google.com/books/about/And_Then_There_Were_None_Agatha_Christie.html?hl=&id=e0sNzwEACAAJ
previewLink: http://books.google.com/books?id=e0sNzwEACAAJ&dq=And+Then+there+Were+None&hl=&as_pt=BOOKS&cd=5&source=gbs_api
isbn10: 1804223077
isbn13: 9781804223079
localCoverImage: _COVERS/And Then There Were None (Agatha Christie Mysteries Collection) - Agatha Christie.jpg
tags:
  - book
banner:
status: Reading
rating:
date_started: 2026-01-26
date_finished:
---
# ■ CASE FILE · [[And Then there Were None]]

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

[[Library/And Then there Were None/Characters and Suspects/New Suspect|⊕ Add Suspect]] | [[Library/And Then there Were None/Clues and Evidence/New Clue|⊕ Add Clue]] | [[Library/And Then there Were None/Reading Sessions/New Session|⊕ Log Session]]

---

## ▸ Suspects & Characters

```dataview
TABLE without id file.link as "Name", role as "Role", suspicion_level as "Suspicion"
FROM "And Then there Were None"
WHERE contains(tags, "character")
SORT suspicion_level DESC
```

## ▸ Clues & Evidence

```dataview
TABLE without id file.link as "Evidence", type as "Type", related_suspects as "Related To"
FROM "And Then there Were None"
WHERE contains(tags, "clue")
SORT type ASC
```

## ▸ Hypotheses

```dataview
TABLE confidence as "Confidence", status as "Status"
FROM "And Then there Were None"
WHERE contains(tags, "hypothesis")
SORT confidence DESC
```

## ▸ Timeline

```dataview
TABLE time as "Time", verified as "Verified"
FROM "And Then there Were None"
WHERE contains(tags, "event")
SORT date ASC, time ASC
```

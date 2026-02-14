# 🕵️‍♂️ Detective's Dashboard

> [!tip] Quick Navigation
> 🗺️ **[[Master Investigation Canvas|Open the Crazy Wall]]**
> 📅 **[[Primary Timeline|View Master Timeline]]**

---

## ⚡ Quick Actions
[[Sterling|➕ Add Suspect]] | [[Clues and Evidence/New Clue|➕ Add Clue]] | [[Reading Sessions/New Session|➕ Log Session]]

## 👥 The Suspect Board

_Tracking suspicion levels and verified alibis._
```dataview
TABLE without id file.link as "Name", role as "Role", suspicion_level as "Suspicion", alibi_status as "Alibi"
FROM "Characters and Suspects"
WHERE contains(tags, "suspect")
SORT suspicion_level DESC
```
---------------------------------------------------------
## 🧩 Evidence Locker

_Open clues and unsolved mysteries._
```dataview
TABLE without id file.link as "Evidence", type as "Type", related_suspects as "Related To", location_found as "Found At"
FROM "Clues and Evidence"
WHERE status != "Solved" AND status != "Red Herring"
SORT type ASC
```
---------------------------------------------------------
## 💡 Working Hypotheses

_Current theories on the case._
```dataview
TABLE confidence as "Confidence (1-10)", status as "Status"
FROM "Hypotheses"
WHERE status = "Open"
SORT confidence DESC
```

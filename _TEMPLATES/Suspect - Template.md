---
tags:
  - character
  - suspect
role: Suspect # Options: Suspect, Witness, Victim
status: Alive # Options: Alive, Deceased, Missing, Arrested
suspicion_level: Low # Options: Low, Medium, High, Cleared
alibi_status: Unverified # Options: Verified, Broken, Unverified
---
# ★ SUSPECT · [[<% tp.file.title %>]]

> [!suspect] Suspect Profile
> **Role:**
>
> ```meta-bind
> INPUT[select(option(Suspect), option(Witness), option(Victim)):role]
> ```
>
> **Status:**
>
> ```meta-bind
> INPUT[select(option(Alive), option(Deceased), option(Missing), option(Arrested)):status]
> ```
>
> **Suspicion:**
>
> ```meta-bind
> INPUT[select(option(Low), option(Medium), option(High), option(Cleared)):suspicion_level]
> ```

## ▸ Profile

* **Occupation:**
* **Relation to Victim:**

## ▸ Means, Motive, Opportunity

> [!warning] The Detective's Triad

| Factor | Details |
|--------|---------|
| **Motive** | *Why would they do it?* |
| **Means** | *Could they have done it?* |
| **Opportunity** | *Were they able to be there?* |

## ▸ Interrogation & Lies

*Did they say something that didn't add up?*

## ▸ Connected Clues

```dataview
TABLE type as "Evidence Type", status as "Status"
FROM "<% tp.file.folder() %>"
WHERE contains(related_suspects, [[<% tp.file.title %>]])
```

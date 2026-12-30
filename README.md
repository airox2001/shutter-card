# Shutter Control Card

[![Release](https://img.shields.io/github/v/release/airox2001/shutter-control-card)](https://github.com/airox2001/shutter-control-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/shutter-control-card)](LICENSE)

An animated Home Assistant card for **roller shutters** (any `cover` entity), in **five styles**:
futuristic, industrial, sport, glass and cyber.

![Shutter Control Card in its five styles, by day](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- A **window with the shutter** that comes down as far as it really is, and moves while the shutter is opening or closing, with an arrow
- **Day or night** outside the window: sun and blue sky by day, moon and stars after sunset
- **Position in %** and the state: open, closed, open at X %, opening, closing, unavailable
- **Three buttons**: open ▲, stop ■, close ▼
- A **slider** to send the shutter to any position
- Tap the window or the name to open the usual Home Assistant details

## Day and night

After sunset the sky in the window turns dark, with the moon and twinkling stars.
The card reads this from `sun.sun`, which Home Assistant has by default.

![The five styles at night, with English labels](images/night.png)

## The five styles

| `style` | Look |
|---|---|
| `futuristic` | Cyan neon, a fine grid and a scanning light |
| `industrial` | Riveted metal, brass buttons, yellow and black stripes while it moves |
| `sport` | Carbon fibre, red racing stripes, slanted buttons |
| `glass` | Frosted glass in white, fits light and dark dashboards |
| `cyber` | Magenta neon on deep purple |

## Installation

Search for **Shutter Control Card** in HACS / Marketplace and install it:

- **Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Shutter Control Card* and install it.
- **HACS (2026.10 and older):** open HACS, search for *Shutter Control Card* and download it.

**Manual:** copy `shutter-control-card.js` to `/config/www/` and add the resource `/local/shutter-control-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Upgrading from 0.x (Shutter Card)

Version 2.0.0 renames the card from **Shutter Card** to **Shutter Control Card**, because the name
`shutter-card` is used by another, older card. The old name is **not** kept as an alias,
so existing dashboards must be updated once:

1. **Change the type** in every card: `type: custom:shutter-card` → `type: custom:shutter-control-card`.
   All other options (`entity`, `name`, `style`, `lang`) stay exactly the same.
2. **Reinstall from the new repository:** in HACS / Marketplace remove *Shutter Card* (old repository
   `airox2001/shutter-card`) and install *Shutter Control Card* (search for it in HACS / Marketplace).
3. **Manual install only:** the file and the resource change too: `/local/shutter-card.js` →
   `/local/shutter-control-card.js`. Remove the old resource, add the new one, then reload the browser.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste:

```yaml
type: custom:shutter-control-card
entity: cover.living_room
name: Living room      # optional
style: futuristic      # futuristic, industrial, sport, glass, cyber
lang: en               # it (default) or en
```

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | A `cover` entity |
| `name` | the entity's name | Name shown on the card |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport`, `glass` or `cyber` |
| `lang` | `it` | Language of the labels: `it` or `en` |

If you pick the card from the card list instead, it starts with your first `cover` entity already filled in.

### Several shutters

```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:shutter-control-card
    entity: cover.living_room
    style: futuristic
    lang: en
  - type: custom:shutter-control-card
    entity: cover.kitchen
    style: glass
    lang: en
```

## Good to know

- The slider needs a cover that supports positions (`set_cover_position`).
  Covers without a position are shown fully open or fully closed.
- If the `entity` does not exist (a typo, or a renamed cover), the card says *Entity not found: cover.xxx*
  (*Entità non trovata* in Italian) and shows the shutter by itself as soon as the entity appears.
- The buttons call `cover.open_cover`, `cover.stop_cover` and `cover.close_cover`.
- The fonts (Orbitron, Rajdhani and Righteous) are built into the card: it works offline, see [Fonts](#fonts).

---

## Italiano

Scheda animata per Home Assistant per le **tapparelle** (qualsiasi entità `cover`), in **cinque stili**:
futuristico, industriale, sport, vetro e cyber.

**Cosa mostra**

- La **finestra con la tapparella** che scende davvero fin dove è, e si muove con una freccia mentre apre o chiude
- **Giorno o notte** fuori dalla finestra: sole e cielo azzurro di giorno, luna e stelle dopo il tramonto (da `sun.sun`)
- La **posizione in %** e lo stato: aperta, chiusa, aperta al X %, in apertura, in chiusura, non disponibile
- **Tre tasti**: apri ▲, stop ■, chiudi ▼
- Un **cursore** per mandarla a qualsiasi altezza
- Toccando la finestra o il nome si aprono i dettagli di Home Assistant

**Installazione:** cerca **Shutter Control Card** in HACS / Marketplace e installala
(Impostazioni → Marketplace da Home Assistant 2026.11; con HACS, nelle versioni precedenti, apri HACS e cercala).

**Aggiornare dalla 0.x (Shutter Card):** dalla versione 2.0.0 la scheda si chiama **Shutter Control Card**
(il nome `shutter-card` è usato da un'altra scheda, più vecchia) e il vecchio nome non funziona più:

1. In ogni scheda cambia il tipo: `type: custom:shutter-card` → `type: custom:shutter-control-card`; le altre opzioni restano uguali.
2. In HACS / Marketplace rimuovi *Shutter Card*, poi cerca e installa *Shutter Control Card*.
3. Solo installazione manuale: la risorsa cambia da `/local/shutter-card.js` a `/local/shutter-control-card.js`.

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:shutter-control-card
entity: cover.soggiorno
name: Soggiorno        # facoltativo
style: futuristic      # futuristic, industrial, sport, glass, cyber
```

Le scritte sono in italiano; con `lang: en` diventano in inglese.
Il cursore funziona con le tapparelle che hanno la posizione; le altre si vedono tutte aperte o tutte chiuse.
Se l'entità non esiste (errore di battitura o tapparella rinominata) la scheda scrive *Entità non trovata: cover.xxx*
e torna normale da sola quando l'entità c'è.

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `shutter-control-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT for the code (see [LICENSE](LICENSE)), SIL Open Font License 1.1 for the fonts (see [OFL.txt](OFL.txt)).

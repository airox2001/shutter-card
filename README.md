# Shutter Card

An animated Home Assistant card for **roller shutters** (any `cover` entity), in **five styles**:
futuristic, industrial, sport, glass and cyber.

![Shutter Card in its five styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- A **window with the shutter** that comes down as far as it really is, and moves while the shutter is opening or closing (with an arrow)
- **Day or night** outside the window: sun and blue sky by day, moon and stars after sunset (from `sun.sun`)
- **Position in %** and the state: open, closed, open at X %, opening, closing
- **Three buttons**: open ▲, stop ■, close ▼
- A **slider** to send the shutter to any position
- Tap the window or the name to open the usual Home Assistant details
- Each style has its own look: neon grid and scanning light (futuristic), riveted metal with yellow-black stripes while moving (industrial), carbon and racing stripes (sport), frosted glass (glass), magenta neon (cyber)

## Installation

**Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Shutter Card* and install it.
If it is not in the catalog yet, use **Add from link** with `https://github.com/airox2001/shutter-card` (type: Dashboard).

**HACS (2026.10 and older):** HACS → ⋮ → Custom repositories → `https://github.com/airox2001/shutter-card`, category **Dashboard**, then install *Shutter Card*.

**Manual:** copy `shutter-card.js` to `/config/www/` and add the resource `/local/shutter-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

```yaml
type: custom:shutter-card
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

The slider needs a cover that supports positions (`set_cover_position`).
Covers without a position are shown fully open or fully closed.

---

## Italiano

Scheda animata per Home Assistant per le **tapparelle** (qualsiasi entità `cover`), in **cinque stili**:
futuristico, industriale, sport, vetro e cyber.

**Mostra:** la finestra con la tapparella che scende davvero fin dove è, e si muove mentre apre o chiude;
fuori è giorno o notte (sole o luna e stelle); la posizione in %; tre tasti (apri, stop, chiudi);
il cursore per mandarla a qualsiasi altezza.

```yaml
type: custom:shutter-card
entity: cover.soggiorno
name: Soggiorno
style: futuristic      # futuristic, industrial, sport, glass, cyber
```

Le scritte sono in italiano; con `lang: en` diventano in inglese.

## License

MIT

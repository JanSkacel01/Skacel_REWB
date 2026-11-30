# Chalk & Crimp

A personal responsive website about bouldering and wall climbing, built with **Bootstrap 5**.

## Links

- **Live website:** https://janskacel01.github.io/Skacel_REWB/
- **Mobile wireframe (Figma):** [Chalk & Crimp – Mobile homepage wireframe](https://www.figma.com/design/bdyoqr50nqgM0NfeL17AkP/Chalk---Crimp-%E2%80%93-Mobile-homepage-wireframe?node-id=0-1&t=LbDHd2jDpPnaagBw-1)

## Pages

| Page | Content |
|---|---|
| `index.html` | Home – carousel, intro, stats, featured crags, discipline tabs, progress, latest ascents, tips |
| `about.html` | About me – my story, stats, gear |
| `crags.html` | Crags – photo cards with a detail modal |
| `petrohrad.html` | Crag guide – third breadcrumb level (Home / Crags / Petrohrad) |
| `logbook.html` | Logbook – DataTable with 56 ascents (paging, sorting, search) |
| `join.html` | Join a session – registration form with validation |

## Libraries

- [Bootstrap 5.3](https://getbootstrap.com/) (`css/`, `js/`)
- [Bootstrap Icons](https://icons.getbootstrap.com/) (`vendor/bootstrap-icons/`)
- [DataTables](https://datatables.net/) with Bootstrap 5 styling (`vendor/datatables/`)

All libraries are included in the repository, so no build step is needed.

## Run locally

Open `index.html` in a browser, or start a simple server:

```bash
python3 -m http.server 8765
```

and go to http://localhost:8765.

Photos: [Unsplash](https://unsplash.com/).

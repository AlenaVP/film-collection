# 🎬 Film Collection

A small movie catalog application built with Angular 21 as part of the [RS School Angular Course](https://rs.school/angular/).

---

## 📋 Features

- Browse a catalog of 12 films with poster, title, year, genre and rating
- Search films by title in real time
- Add or remove films from favorites via button on each card
- Favorite status indicator (❤️/🤍) on poster — visual in catalog, clickable on detail page
- View full film details on a separate page (including duration in a human-readable format)
- Breadcrumb navigation that reflects the current page
- 404 page for unknown routes
- Fully responsive layout

---

## 🌐 Live Demo

[https://alenavp.github.io/film-collection/](https://alenavp.github.io/film-collection/)

---

## 🛠️ Tech Stack

- **Angular 21** — standalone components, no NgModules
- **TypeScript** — strict mode enabled
- **Angular Signals** — all reactivity via `signal()` and `computed()`, no RxJS
- **Angular Router** — client-side routing with route parameters
- **SCSS** — plain CSS/SCSS, no UI libraries

---

## 🚀 How to Run Locally

**Prerequisites:** Node.js v22.12.0+

```bash
# Clone the repository
git clone https://github.com/AlenaVP/film-collection.git
cd film-collection

# Install dependencies
npm install

# Start the development server
npx ng serve
```

Open your browser at `http://localhost:4200`.

---

## 🔍 Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
└── app/
    ├── components/
    │   ├── about/           # About page
    │   ├── breadcrumbs/     # Route-aware breadcrumb navigation
    │   ├── error404/        # 404 Not Found page
    │   ├── film-details/     # Film card (catalog) + Film detail page (dual-mode)
    │   ├── footer/          # App footer
    │   ├── header/          # App header with navigation
    │   └── home/            # Catalog page with search
    ├── directives/
    │   └── autofocus.ts     # Custom autofocus attribute directive
    ├── mock-data/
    │   └── films.json       # Mock film data (12 films)
    ├── models/
    │   ├── breadcrumb-item.ts
    │   └── film.model.ts
    ├── pipes/
    │   └── duration-pipe.ts # Converts minutes → "1h 30min" format
    └── services/
        └── films.ts         # Global film service with signal-based state
```

---

## ✅ RS School Checklist

### Components
- [x] Film card accepts data via `input()`
- [x] Film card notifies parent via `output()`
- [x] Film list rendered using `@for`
- [x] Conditional rendering via `@if` ("Nothing found")
- [x] Details page shows full film information
- [x] Header, Breadcrumbs, and Footer on every page

### Routing
- [x] At least 2 routes configured
- [x] Navigation via `routerLink`
- [x] URL parameter correctly read on details page
- [x] Wildcard route handled

### Directive
- [x] Custom attribute directive created as standalone
- [x] Sets focus on element when it appears
- [x] Applied to the search field

### Pipe
- [x] Custom pipe created as standalone
- [x] Converts minutes into human-readable duration format
- [x] Used in the template of at least one component

### Service and Signals
- [x] Service registered globally
- [x] Data stored in `signal()`
- [x] Filtering implemented via `computed()`
- [x] Search by title works

### Code Quality
- [x] TypeScript strict mode enabled
- [x] No linter errors
- [x] Code organized into logical folders
- [x] README filled in

---

## 👩‍💻 Author

**Alena** — [GitHub](https://github.com/AlenaVP)

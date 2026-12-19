# Game Hub

A game discovery web app. Browse a catalogue of video games, search by name, filter by genre and platform, sort the results and switch between dark and light themes. Game data comes from the [RAWG Video Games Database API](https://rawg.io/apidocs).

**Live demo:** <!-- add your Vercel URL here -->

<!-- Add a screenshot: ![Game Hub screenshot](./screenshot.png) -->

## Features

- Grid of game cards
- Search games by name
- Filter by genre
- Filter by platform
- Sort the list
- Dark and light mode
- Loading placeholders and error messages

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript |
| Build tool | Vite |
| UI | Chakra UI v3, Emotion, React Icons |
| Data fetching | Axios |
| Forms | React Hook Form (search box) |
| Theming | next-themes |
| Code quality | ESLint, typescript-eslint |
| Hosting | Vercel |

## Getting started

### Prerequisites

- Node.js (a current LTS version) and npm
- A free RAWG API key from <https://rawg.io/apidocs>

### Installation

```bash
git clone https://github.com/x0ya/game-hub.git
cd game-hub
npm install
```

### Configure the API key

Create a file named `.env.local` in the project root (next to `package.json`) and add your key:

```
VITE_RAWG_KEY=your_key_here
```

Keep this file out of version control. Restart the dev server after changing it, because Vite reads it only at startup.

### Run the app

```bash
npm run dev
```

Open the local address that Vite prints in the terminal, usually <http://localhost:5173>.

To try a production build, run `npm run build` and then `npm run preview`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint |

## Project notes

- The app has no backend or database. All game data is fetched from the RAWG API.
- There are no user accounts. The only thing saved in the browser is the theme choice.

## Possible improvements

- Game details page
- Pagination or infinite scrolling
- Favourites with user accounts
- Automated tests

## Acknowledgements

Game data provided by [RAWG](https://rawg.io).

## License

<!-- Add a license, for example MIT -->

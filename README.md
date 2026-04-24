# redux-project

A React + Redux demo app built with Vite. It demonstrates the classic Redux pattern (manual action creators + reducer) alongside Redux Toolkit's `configureStore`.

## What it does

On load, the app fetches posts from the public [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) API and displays them as a list. Redux manages three async states throughout the request lifecycle:

- **Loading** — shows a "Loading..." message while the request is in flight
- **Success** — renders each post's title and body
- **Failure** — displays the error message if the request fails

## Tech Stack

| Technology | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| Redux | 5 |
| Redux Toolkit | 2 |
| React-Redux | 9 |

## Project Structure

```
src/
├── App.jsx                          # Root component
├── PostList.jsx                     # UI component — consumes Redux store
└── store/
    ├── store.js                     # Configures the Redux store
    ├── actions/
    │   └── postActions.js           # Action creators + async thunk (fetchPosts)
    └── reducers/
        └── postReducer.js           # Handles post state transitions
```

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

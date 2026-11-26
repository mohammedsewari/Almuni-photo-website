# Scrum Update: Event Graduating Class

**Compared with:** the original `dit2vso-4-main.zip`  
**Date:** 26 November 2026

## What changed

The Events feature lets an admin record which graduating class an event is for. The event and its class are saved together, so the information is still there when the page is opened again.

- **Issue #21 — Add a graduating class:** The event form now has a Graduating Class field, for example “2025 Software Development”.
- **Issue #22 — Show the class on the event page:** The Events page shows the class in the event list and on the selected event’s details. The class can also be updated there.
- **Local run fix:** The Events page and API can now communicate through the local development server. This avoids requests going to the wrong address when the app is opened through a forwarded VS Code port.
- **API startup fix:** The server now mounts the Events API using the correct route, so the API can start and serve event requests.

## Component view

This simplified C4-style diagram shows the parts involved and how the class moves from the screen into storage.

```mermaid
flowchart LR
    Admin["Admin in browser"]
    EventsPage["Events page<br/>Enter, view and update class"]
    ViteProxy["Local Vite proxy<br/>Routes /api requests"]
    EventsRoute["Events API route"]
    Controller["Event controller"]
    Service["Event service"]
    EventModel["Event data model<br/>Includes graduatingClass"]
    Database[("Local SQLite database")]

    Admin --> EventsPage
    EventsPage -->|"HTTP / JSON"| ViteProxy
    ViteProxy -->|"Forwards to API"| EventsRoute
    EventsRoute --> Controller
    Controller --> Service
    Service --> EventModel
    EventModel --> Database
```

The **Events page** is the part the admin uses. The API route, controller and service carry the request to the saved event data. The `graduatingClass` field in the event data model makes the class part of the saved event rather than temporary text on the screen. The Vite proxy is only for local development; it helps the browser reach the API from the same app address.

## Files changed from the original ZIP

### Event feature

- Added [EventsView.vue](client/src/views/EventsView.vue) for creating events, assigning a class, and viewing/updating the class.
- Added [example-event-router.js](server/src/routes/example-event-router.js), [example-event-controller.js](server/src/controllers/example-event-controller.js), and [example-event-service.js](server/src/services/example-event-service.js) to handle event requests.
- Updated [event.js](server/src/models/event.js) to save the graduating class with each event.
- Updated [DefaultLayout.vue](client/src/layouts/DefaultLayout.vue) and [index.js](client/src/router/index.js) to make the Events page reachable from the website menu.
- Updated the API [index.js](server/src/index.js) to connect the Events API to the server. Its route binding was corrected so the server can start.

### Local connection

- Updated [vite.config.js](client/vite.config.js) to forward local `/api` requests to the API.
- Updated [.env.example](client/.env.example) so a fresh local setup uses that proxy.

Package manifests and lockfiles were not changed.

## Local-only setup files

These are created for running the app on this machine and are not part of the feature source code:

- `client/.env` and `server/.env.dev`: local settings for the client and API.
- `server/db/database.dev.sqlite`: local development database created with the seed command.
- Installed dependencies and the client build output.

## Check-in

The client production build succeeds, and the local Events API responds with JSON. The event list is empty until an event is created.

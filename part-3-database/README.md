# Part 3 - Database Layer

**Owner:** Database team member

This folder contains the project's simple JSON-based data store and helper functions used by the backend and feature modules.

## Contents
- `data/db.json` - seed data (workouts and nutrition entries)
- `db.js` - helper functions to read/write the JSON database

## API (helpers)
- `readDB()` / `writeDB(data)`
- `getCollection(name)` / `setCollection(name, items)`
- `generateId(prefix)`

## Notes
- This is a file-based DB for local development (easy to run with no extra setup).
- For production, this layer can be replaced with MongoDB/PostgreSQL while keeping the same interface.
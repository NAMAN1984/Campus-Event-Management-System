# Campus Event Management System

A student project prototype for browsing campus events and registering participants.

## Stack
Node.js, Express, HTML, CSS and JavaScript

## Features
- View upcoming events
- Register with name and email
- Prevent duplicate registrations
- Enforce event capacity
- JSON-file persistence
- REST API to list, create and delete events

## Run locally
```bash
npm install
npm start
```
Open http://localhost:3000

## API
- GET /api/events
- POST /api/events
- POST /api/events/:id/register
- DELETE /api/events/:id

This is a learning prototype. Authentication and role-based authorization should be added before real deployment.

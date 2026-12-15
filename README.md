# Week 2 – The Core Data Layer

NestJS + MongoDB/Mongoose API for users, communities, and memberships.

## Setup
1. Install Node.js LTS and MongoDB, or create a MongoDB Atlas database.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. Run `npm run start:dev`.

The API uses the global `/api` prefix. Request validation rejects unknown fields, and invalid MongoDB ObjectIds return HTTP 400.

## Endpoints
- `POST /api/users` – create a user (name, email; optional bio, skills, education, interests).
- `GET /api/users/:id` – get a user.
- `POST /api/communities` – create a community (name, optional description/type, and acting `userId`).
- `GET /api/communities` – list communities.
- `GET /api/communities/:id` – get a community.
- `POST /api/communities/:id/members` – add a user using body `{ "userId": "..." }`.
- `GET /api/communities/:id/members` – list memberships.

Memberships have a unique user/community pair. Communities have a unique slug derived from their name. Duplicate records return HTTP 409.

## Example request order
Create a user first, then use the returned user `_id` as `userId` when creating a community. Add members using their user IDs.

No passwords or sign-in are implemented; the acting user is temporarily supplied in request bodies as required by the assignment.
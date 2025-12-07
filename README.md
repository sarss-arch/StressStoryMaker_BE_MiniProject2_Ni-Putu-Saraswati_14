# TPM_BE_MiniProject2_Saras_37

Merged Stress Story Maker + TPM2 structure.

## Setup (local)
1. Install dependencies:
```
npm install
```

2. Generate Prisma client:
```
npx prisma generate
```

3. Run migration (SQLite default) and create DB file:
```
npx prisma migrate dev --name init
```

4. Seed database:
```
npm run seed
```

5. Start server:
```
npm run dev
```

## Endpoints
- GET /api/categories
- POST /api/categories
- PUT /api/categories/:id
- DELETE /api/categories/:id

- GET /api/stories
- GET /api/stories/:id
- POST /api/stories (form-data: title, content, categoryId, image file)
- PUT /api/stories/:id
- DELETE /api/stories/:id

Uploads are stored in `/uploads/` and served at `/uploads/<filename>`.

## Notes
- The project defaults to SQLite for simplicity. To use MySQL or Postgres, change `DATABASE_URL` in .env to a MySQL/Postgres connection string and re-run migrations.

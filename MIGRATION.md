## Production-Only Migration Flow (No Docker)

We do **not** run `supabase start` locally. All migrations are executed directly
in the Supabase **SQL Editor**, and the SQL files are saved in this repo to
preserve history.

### Steps

1) Create a new SQL file in `migrations/` with the next version number:

```
migrations/007_add_example.sql
```

2) Paste the SQL into Supabase SQL Editor and run it.

3) Commit the migration file to the repo.

### Why this works

- Production is the source of truth.
- Repo stores the versioned history.
- Supabase SQL Editor keeps the execution log in the project.

### Notes

- Do **not** edit tables via the UI.
- Always append new migrations; do not rewrite old ones.

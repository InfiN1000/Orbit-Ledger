# Step 0: PHP and Supabase connection setup

The PHP application uses `public/` as its web root. Keep `.env` in the project root, outside `public/`; the PHP API reads database credentials there. Do not place credentials in HTML, JavaScript, or API responses.

## Configure the Session Pooler

1. In Supabase, open **Connect** and choose the **Session pooler** connection details.
2. Copy `.env.example` to `.env` if needed, then fill in `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` in `.env`. The checked-in `.env` is a blank template and is excluded from Git.
3. Make sure PHP 8 and the `pdo_pgsql` extension are available.
4. Start the local PHP server from the project root:

   ```powershell
   php -S 127.0.0.1:8000 -t public
   ```

5. Open `http://127.0.0.1:8000/db-test.php`. With valid Session Pooler settings, the page reports a successful connection. If settings are blank or invalid, it shows a generic failure without displaying credentials or database error details.

## Create the database schema

After the connection test succeeds, paste `sql/schema.sql` into the Supabase SQL Editor and run it. It creates the base tables for the nine forms, chart of accounts, settings, inventory, document numbering, and ledger postings. The editable chart of accounts will be seeded in Step 1 with placeholder UACS codes that must be verified against the official UACS.

## Project folders

- `public/` — web root and browser-facing files
- `api/` — JSON API endpoints, added in later steps
- `src/` — PDO connection and application services
- `sql/` — database schema and later seed scripts
- `.env` — private local database credentials; never commit or serve this file

The older browser-only prototype remains at the project root during this staged transition. Use `public/` as the web root for the PHP version.

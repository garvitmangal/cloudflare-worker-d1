# Simplified D1 API

A Cloudflare Worker API using D1 SQLite database for managing books data.

## Features

- SQL query execution through API endpoints
- Secure endpoint for CMS operations
- Support for SELECT, INSERT, and UPDATE operations
- Authentication using Bearer tokens
- Input validation and SQL injection protection

## API Endpoints

### Public Endpoint: `/api/get`
- Allows SELECT queries only
- No authentication required
- POST request with JSON body

Example:
```bash
curl -X POST https://your-worker.dev/api/get \
  -H "Content-Type: application/json" \
  -d '{
    "sql": "SELECT * FROM books WHERE cat_id = ?",
    "params": [1]
  }'
```

### CMS Endpoint: `/api/cms`
- Allows SELECT, INSERT, and UPDATE operations
- Requires Bearer token authentication
- Protected against sensitive table operations
- POST request with JSON body and auth header

Example:
```bash
curl -X POST https://your-worker.dev/api/cms \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SECRET_TOKEN" \
  -d '{
    "sql": "UPDATE books SET name = ? WHERE book_id = ?",
    "params": ["New Title", 123]
  }'
```

## Development

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Deploy to Cloudflare:
```bash
npm run deploy
```

## Security Features

- SQL injection protection using prepared statements
- Query validation and sanitization
- Protection against multiple statement execution
- Sensitive table operation prevention
- Bearer token authentication for CMS operations

## Environment Variables

- `SECRET_TOKEN`: Bearer token for CMS endpoint authentication
- `D1_DATABASE`: D1 database binding

## License

MIT License

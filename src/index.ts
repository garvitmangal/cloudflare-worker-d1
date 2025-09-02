interface SqlRequest {
	sql: string;
	params?: any[];
}

export interface Env {
	database_name: D1Database;
	SECRET_TOKEN: string;
}

// Add this helper function at the top of the file
function validateSqlQuery(sql: string, allowedTypes: string[]): boolean {
	// Remove comments and normalize whitespace
	const cleanSql = sql
		.replace(/--.*$/gm, '') // Remove single line comments
		.replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
		.trim();

	// Check for multiple statements
	if (cleanSql.includes(';')) {
		return false;
	}

	// Get the first word of the query (the command type)
	const queryType = cleanSql.split(' ')[0].toLowerCase();
	return allowedTypes.includes(queryType);
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const { pathname } = new URL(request.url);

		if (pathname == "/api/get") {

			// Only allow POST requests
			if (request.method !== 'POST') {
				return new Response('Only POST requests are allowed', { status: 405 });
			}

			try {
				const { sql, params = [] } = await request.json() as SqlRequest;

				// Enhanced security check
				if (!validateSqlQuery(sql, ['select'])) {
					return new Response('Invalid query. Only single SELECT queries are allowed',
						{ status: 403 });
				}

				// Execute the query with prepared statement
				const { results, success, error } = await env.database_name
					.prepare(sql)
					.bind(...params)
					.run();

				if (!success) {
					return Response.json({ error }, { status: 400 });
				}

				return Response.json({ results });

			} catch (error) {
				return Response.json(
					{ error: 'Invalid request format or SQL query' },
					{ status: 400 }
				);
			}

		}

		return new Response('Not Found', { status: 404 });
	},
} satisfies ExportedHandler<Env>;

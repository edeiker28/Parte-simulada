export function loadConfig() {
    return {
        security: {
            apiKey: process.env.API_KEY || 'defaultApiKey',
            tokenExpiration: '90d',
        },
        database: {
            host: process.env.DB_HOST || 'localhost',
            port: Number(process.env.DB_PORT) || 5432,
            username: process.env.DB_USER || 'user',
            password: process.env.DB_PASS || 'password',
            databaseName: process.env.DB_NAME || 'payments_db',
        },
        paymentGateway: {
            timeout: 120,
            maxRetries: 3,
        },
    };
}
// backend/dbService.js
const knex = require('knex');

// Configure Knex for PostgreSQL
const db = knex({
    client: 'pg',
    connection: {
        host: process.env.PGHOST || 'localhost',
        user: process.env.PGUSER || 'postgres',
        password: process.env.PGPASSWORD || '',
        database: process.env.PGDATABASE || 'baseline',
        port: process.env.PGPORT || 5432
    }
});

/**
 * Upserts feature and support data into the database using transactions.
 * @param {Object} transformedData - { features: Array, featureSupport: Array }
 */
async function saveDataToDb(transformedData) {
    const { features, featureSupport } = transformedData;
    const trx = await db.transaction();
    try {
        // Upsert features
        for (const feature of features) {
            await trx('web_features')
                .insert({ name: feature.name, description: feature.description })
                .onConflict('name')
                .merge();
        }
        // Upsert feature support
        for (const support of featureSupport) {
            await trx('feature_support')
                .insert({
                    feature_id: support.feature_id,
                    browser_id: support.browser_id,
                    status: support.status,
                    status_date: support.status_date
                })
                .onConflict(['feature_id', 'browser_id'])
                .merge();
        }
        await trx.commit();
    } catch (error) {
        await trx.rollback();
        console.error('Error saving data to DB:', error);
        throw error;
    }
}

module.exports = { db, saveDataToDb };

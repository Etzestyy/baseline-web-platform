exports.up = function(knex) {
  return knex.schema.table('web_features', function(table) {
    table.string('category');
  });
};

exports.down = function(knex) {
  return knex.schema.table('web_features', function(table) {
    table.dropColumn('category');
  });
};

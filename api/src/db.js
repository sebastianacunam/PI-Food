require('dotenv').config();
const { Sequelize } = require('sequelize');
const pg = require('pg');
const fs = require('fs');
const path = require('path');

const {
  DB_USER, DB_PASSWORD, DB_HOST, DB_NAME, DATABASE_URL, NODE_ENV,
} = process.env;

if (NODE_ENV === 'production' && !DATABASE_URL) {
  throw new Error('DATABASE_URL must be set in production');
}

const sequelize = DATABASE_URL
  ? new Sequelize(DATABASE_URL, {
      dialect: 'postgres',
      dialectModule: pg,
      logging: false,
      dialectOptions: NODE_ENV === 'production'
        ? { ssl: { require: true, rejectUnauthorized: false } }
        : {},
    })
  : new Sequelize(`postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/${DB_NAME}`, {
      dialectModule: pg,
      logging: false,
      native: false,
    });

const basename = path.basename(__filename);
const modelDefiners = [];

// Leemos todos los archivos de la carpeta Models
fs.readdirSync(path.join(__dirname, '/models'))
  .filter(
    (file) =>
      file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
  )
  .forEach((file) => {
    modelDefiners.push(require(path.join(__dirname, '/models', file)));
  });

// Injectamos la conexión (sequelize) a todos los modelos
modelDefiners.forEach((model) => model(sequelize));

// Capitalizamos los nombres de los modelos
let entries = Object.entries(sequelize.models);
let capsEntries = entries.map(([key, value]) => [
  key[0].toUpperCase() + key.slice(1),
  value,
]);
sequelize.models = Object.fromEntries(capsEntries);

// Relacionamos los modelos
const { Recipe, Diet } = sequelize.models;

Recipe.belongsToMany(Diet, { through: 'recipe_diet' });
Diet.belongsToMany(Recipe, { through: 'recipe_diet' });

let syncPromise;
const initializeDatabase = () => {
  if (!syncPromise) {
    syncPromise = sequelize.sync({ force: false }).catch((error) => {
      syncPromise = undefined;
      throw error;
    });
  }
  return syncPromise;
};

// Exportamos los modelos y la conexión
module.exports = {
  ...sequelize.models, // para importar los modelos
  conn: sequelize, // para importar la conexión
  initializeDatabase,
};

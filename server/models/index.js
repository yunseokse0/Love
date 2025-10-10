const { Sequelize } = require('sequelize');
const dbConfig = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

let sequelize;

if (config.url) {
  // PostgreSQL with connection URL (for production/Vercel)
  sequelize = new Sequelize(config.url, {
    dialect: config.dialect,
    dialectOptions: config.dialectOptions,
    logging: config.logging,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  });
} else if (config.storage) {
  // SQLite (for development)
  sequelize = new Sequelize({
    dialect: config.dialect,
    storage: config.storage,
    logging: config.logging,
  });
} else {
  // MySQL/PostgreSQL with credentials
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
      host: config.host,
      dialect: config.dialect,
      logging: config.logging,
      pool: config.pool,
    }
  );
}

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./User')(sequelize, Sequelize);
db.Match = require('./Match')(sequelize, Sequelize);
db.Chat = require('./Chat')(sequelize, Sequelize);
db.Message = require('./Message')(sequelize, Sequelize);
db.Anniversary = require('./Anniversary')(sequelize, Sequelize);
db.Wishlist = require('./Wishlist')(sequelize, Sequelize);

// Define associations
// User associations
db.User.hasMany(db.Match, { foreignKey: 'userId1', as: 'matches1' });
db.User.hasMany(db.Match, { foreignKey: 'userId2', as: 'matches2' });
db.User.hasMany(db.Message, { foreignKey: 'senderId', as: 'sentMessages' });
db.User.hasMany(db.Anniversary, { foreignKey: 'userId' });
db.User.hasMany(db.Wishlist, { foreignKey: 'userId' });

// Match associations
db.Match.belongsTo(db.User, { foreignKey: 'userId1', as: 'user1' });
db.Match.belongsTo(db.User, { foreignKey: 'userId2', as: 'user2' });
db.Match.hasOne(db.Chat, { foreignKey: 'matchId' });

// Chat associations
db.Chat.belongsTo(db.Match, { foreignKey: 'matchId' });
db.Chat.hasMany(db.Message, { foreignKey: 'chatId' });

// Message associations
db.Message.belongsTo(db.Chat, { foreignKey: 'chatId' });
db.Message.belongsTo(db.User, { foreignKey: 'senderId', as: 'sender' });

// Anniversary associations
db.Anniversary.belongsTo(db.User, { foreignKey: 'userId' });

// Wishlist associations
db.Wishlist.belongsTo(db.User, { foreignKey: 'userId' });

module.exports = db;


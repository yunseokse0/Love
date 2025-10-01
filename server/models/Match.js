module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define('Match', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId1: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    userId2: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    user1Liked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    user2Liked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    matched: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    matchedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  }, {
    tableName: 'matches',
    timestamps: true,
  });

  return Match;
};


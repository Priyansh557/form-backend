const { DataTypes } = require('sequelize');
const sequelize = require('./database');
const Department = require('./department'); 

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  first_name: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  last_name: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  phone: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  gender: {
    type: DataTypes.ENUM('male', 'female', 'other'),
    allowNull: true,
  },
  dept_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: Department,
      key: 'id',
    },
  },
  role: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  joining_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  rating: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  tags: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  profile_color: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
    start_availability: {
    type: DataTypes.TIME,
    allowNull: true,
  },
  end_availability: {
    type: DataTypes.TIME,
    allowNull: true,
  },

  resume: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  profile_picture: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  agreement: {
    type: DataTypes.BOOLEAN,
    allowNull: true,
  },
  deleted_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  tableName: 'users',
  timestamps: false,
});


User.belongsTo(Department, { foreignKey: 'dept_id', as: 'department' });
Department.hasMany(User, { foreignKey: 'dept_id', as: 'users' });

module.exports = User;

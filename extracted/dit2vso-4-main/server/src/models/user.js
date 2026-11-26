import {DataTypes} from 'sequelize'
import {sequelize} from '../config/database.js'

export const User = sequelize.define(
  'User',
  {
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 100],
      },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 100],
      },
    },
    // Names are not unique, so the email is how we recognise a person.
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    // Empty for alumni without an account. Always a hash, never the password.
    hashPassword: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    graduatingYear: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    graduatingClass: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    // Without this, Sequelize would pluralize the model name into the table 'Examples'.
    tableName: 'users',
  },
)

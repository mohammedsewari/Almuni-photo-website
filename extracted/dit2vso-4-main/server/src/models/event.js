import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

export const Event = sequelize.define(
  'Event',
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 200],
      },
    },
    dateTime: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    graduatingClass:{
      type:DataTypes.STRING,
      allowNull: true,
      validate: {
        len:[0,100]
      }
    }
  },
  {
    // Without this, Sequelize would pluralize the model name into the table 'Examples'.
    tableName: 'events',
  },
)

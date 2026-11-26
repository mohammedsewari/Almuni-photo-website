import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

export const Example = sequelize.define(
  'Example',
  {
    value: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 200],
      },
    },
  },
  {
    // Without this, Sequelize would pluralize the model name into the table 'Examples'.
    tableName: 'examples',
  },
)

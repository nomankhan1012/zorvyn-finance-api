import sequelize from '../config/database';
import User from './User';
import Role from './Role';
import FinancialRecord from './FinancialRecord';

// Associations
Role.hasMany(User, { foreignKey: 'role_id' });
User.belongsTo(Role, { foreignKey: 'role_id', as: 'role' });

User.hasMany(FinancialRecord, { foreignKey: 'created_by' });
FinancialRecord.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

export {
  sequelize,
  User,
  Role,
  FinancialRecord,
};

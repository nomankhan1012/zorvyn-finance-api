import { sequelize, Role, User, FinancialRecord } from './models';

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Connecting to database...');
    
    // Force sync to clear data
    await sequelize.sync({ force: true });
    console.log('Database cleared.');

    // 1. Seed Roles
    console.log('Seeding roles...');
    const adminRole = await Role.create({ name: 'admin', description: 'Full management access' });
    const analystRole = await Role.create({ name: 'analyst', description: 'Read records and view insights' });
    const viewerRole = await Role.create({ name: 'viewer', description: 'ReadOnly access to dashboard' });

    // 2. Seed Users
    console.log('Seeding users...');
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@zorvyn.com',
      password: 'password123',
      role_id: adminRole.id,
      status: 'active'
    });

    await User.create({
      name: 'Analyst User',
      email: 'analyst@zorvyn.com',
      password: 'password123',
      role_id: analystRole.id,
      status: 'active'
    });

    await User.create({
      name: 'Viewer User',
      email: 'viewer@zorvyn.com',
      password: 'password123',
      role_id: viewerRole.id,
      status: 'active'
    });

    // 3. Seed Financial Records
    console.log('Seeding financial records...');
    const categories = ['Salary', 'Freelance', 'Rent', 'Groceries', 'Utilities', 'Entertainment', 'Investments'];
    const now = new Date();

    for (let i = 0; i < 50; i++) {
      const type = Math.random() > 0.4 ? 'expense' : 'income';
      const amount = Math.floor(Math.random() * 5000) + 10;
      const category = categories[Math.floor(Math.random() * categories.length)];
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - Math.floor(Math.random() * 90));

      await FinancialRecord.create({
        amount,
        type,
        category,
        date,
        description: `Sample ${type} record ${i + 1}`,
        created_by: adminUser.id
      });
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();

import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const ROLES = [
  { slug: 'super_admin', name: 'Super Admin', isSystem: true },
  { slug: 'admin', name: 'Admin', isSystem: true },
  { slug: 'product_manager', name: 'Product Manager', isSystem: false },
  { slug: 'order_manager', name: 'Order Manager', isSystem: false },
  { slug: 'inventory_manager', name: 'Inventory Manager', isSystem: false },
  { slug: 'marketing_manager', name: 'Marketing Manager', isSystem: false },
  { slug: 'customer_support', name: 'Customer Support', isSystem: false },
  { slug: 'accountant', name: 'Accountant', isSystem: false },
  { slug: 'delivery_manager', name: 'Delivery Manager', isSystem: false },
  { slug: 'content_manager', name: 'Content Manager', isSystem: false },
  { slug: 'customer', name: 'Customer', isSystem: true },
];

async function main() {
  for (const role of ROLES) {
    await prisma.role.upsert({
      where: { slug: role.slug },
      update: { name: role.name },
      create: role,
    });
  }

  const superAdminRole = await prisma.role.findUniqueOrThrow({
    where: { slug: 'super_admin' },
  });

  const adminPasswordHash = await argon2.hash('ChangeMe@12345', {
    type: argon2.argon2id,
  });

  const superAdmin = await prisma.user.upsert({
    where: { phone: '+8801700000000' },
    update: {},
    create: {
      name: 'Super Admin',
      phone: '+8801700000000',
      email: 'admin@organikfood.local',
      passwordHash: adminPasswordHash,
      isStaff: true,
      isActive: true,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: { userId: superAdmin.id, roleId: superAdminRole.id },
    },
    update: {},
    create: { userId: superAdmin.id, roleId: superAdminRole.id },
  });

  console.log('Seed completed: roles and initial Super Admin created.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

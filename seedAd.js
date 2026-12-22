const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.adSlot.upsert({
    where: { slot: 'top' },
    update: {
      desktopCode: '<div style="width:100%; height:90px; background:blue; color:white; display:flex; align-items:center; justify-content:center;">TEST DESKTOP TOP AD</div>',
      mobileCode: '<div style="width:100%; height:50px; background:green; color:white; display:flex; align-items:center; justify-content:center;">TEST MOBILE TOP AD</div>',
      enabled: true
    },
    create: {
      slot: 'top',
      name: 'Top Banner Ad',
      desktopCode: '<div style="width:100%; height:90px; background:blue; color:white; display:flex; align-items:center; justify-content:center;">TEST DESKTOP TOP AD</div>',
      mobileCode: '<div style="width:100%; height:50px; background:green; color:white; display:flex; align-items:center; justify-content:center;">TEST MOBILE TOP AD</div>',
      enabled: true
    }
  });
  console.log("Seeded top ad");
}
main().catch(console.error).finally(() => prisma.$disconnect());

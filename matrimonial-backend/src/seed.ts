import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  const profilesToSeed = [
    { email: 'priya@example.com', fullName: 'Priya Sharma', gender: 'FEMALE', religion: 'Hindu', location: 'Bangalore', profession: 'Software Engineer', height: 165, dob: '1995-05-15' },
    { email: 'rahul@example.com', fullName: 'Rahul Verma', gender: 'MALE', religion: 'Hindu', location: 'Mumbai', profession: 'Data Scientist', height: 180, dob: '1992-08-20' },
    { email: 'zara@example.com', fullName: 'Zara Khan', gender: 'FEMALE', religion: 'Muslim', location: 'Delhi', profession: 'Architect', height: 160, dob: '1997-02-10' },
    { email: 'david@example.com', fullName: 'David D', gender: 'MALE', religion: 'Christian', location: 'Chennai', profession: 'Marketing Head', height: 175, dob: '1990-11-05' },
    { email: 'neha@example.com', fullName: 'Neha Gupta', gender: 'FEMALE', religion: 'Hindu', location: 'Pune', profession: 'Product Designer', height: 162, dob: '1996-07-25' },
  ];

  for (const p of profilesToSeed) {
    const existingUser = await prisma.user.findUnique({ where: { email: p.email } });
    if (!existingUser) {
      const passwordHash = await bcrypt.hash('password123', 10);
      await prisma.user.create({
        data: {
          email: p.email,
          passwordHash,
          profile: {
            create: {
              fullName: p.fullName,
              gender: p.gender,
              dateOfBirth: new Date(p.dob),
              height: p.height,
              religion: p.religion,
              workLocation: p.location,
              occupationType: p.profession,
              highestEducation: 'Bachelors',
              motherTongue: 'English'
            }
          }
        }
      });
      console.log(`Created profile for ${p.fullName}`);
    }
  }
  
  console.log('Seeding complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import bcrypt from "bcryptjs";
import { prisma } from "./db.js";

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.match.deleteMany();
  await prisma.tournamentTeam.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.team.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      email: "admin@example.com",
      displayName: "Admin",
      passwordHash: await bcrypt.hash("Admin123!", 10),
      role: "ADMIN",
    },
  });

  const captain = await prisma.user.create({
    data: {
      email: "captain@example.com",
      displayName: "Captain",
      passwordHash: await bcrypt.hash("Captain123!", 10),
      role: "USER",
    },
  });

  const team = await prisma.team.create({
    data: {
      name: "Cyber Wolves",
      captainId: captain.id,
      members: {
        create: [{ userId: captain.id, isCaptain: true }],
      },
    },
  });

  await prisma.tournament.create({
    data: {
      title: "Spring CS2 Cup",
      game: "Counter-Strike 2",
      description: "Навчальний демонстраційний турнір для перевірки базового функціоналу системи.",
      maxTeams: 8,
      status: "REGISTRATION",
      startsAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
      createdById: admin.id,
      createdByName: admin.displayName,
      teams: {
        create: [{ teamId: team.id, seed: 1 }],
      },
    },
  });

  console.log("Seed completed");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

import type { PrismaConfig } from "prisma";

export default {
  schema: 'src/server/prisma/schema.prisma',
  migrations: {
    path: "src/server/prisma/migrations",
    seed: "bun src/server/prisma/runSeed.ts"
  },
  views: {
    path: "src/server/prisma/views",
  },
  typedSql: {
    path: "src/server/prisma/queries",
  },
} satisfies PrismaConfig;

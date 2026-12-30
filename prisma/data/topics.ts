import type { Prisma } from "../../src/generated/prisma/client";

export const dataTopics: Prisma.TopicCreateInput[] = [
  {
    title: "Pengembangan Weekly Reporting System",
    description:
      "Pengembangan sistem pelaporan dan monitoring pekerjaan mingguan berbasis website.",
  },
  {
    title: "Pengembangan Backend API",
    description:
      "Pengembangan endpoint API untuk mendukung pengelolaan data sistem.",
  },
  {
    title: "Pengembangan Frontend Dashboard",
    description:
      "Pengembangan antarmuka dashboard untuk monitoring pekerjaan tim.",
  },
  {
    title: "Dokumentasi Sistem",
    description:
      "Penyusunan dokumentasi teknis dan kebutuhan pengembangan sistem.",
  },
];

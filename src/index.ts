import { Hono } from "hono";
import { db } from "./lib/db";

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    title: "Weekly Reporting API",
  });
});

// Get all topics
app.get("/topics", async (c) => {
  const topics = await db.topic.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return c.json({
    success: true,
    message: "Topics retrieved successfully",
    data: topics,
  });
});

// Get topic by ID
app.get("/topics/:id", async (c) => {
  const { id } = c.req.param();

  const topic = await db.topic.findUnique({
    where: { id },
  });

  if (!topic) {
    return c.json(
      {
        success: false,
        message: "Topic not found",
      },
      404,
    );
  }

  return c.json({
    success: true,
    message: "Topic retrieved successfully",
    data: topic,
  });
});

export default app;

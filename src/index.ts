import { Hono } from "hono";
import { db } from "./lib/db";

const app = new Hono();

app.get("/", (c) => {
  return c.json({
    title: "Weekly Reporting API",
  });
});

app.get("/tasks", async (c) => {
  const tasks = await db.task.findmany();

  return c.json(tasks);
});

export default app;

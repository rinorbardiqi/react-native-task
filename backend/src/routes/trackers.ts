import express, { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

interface CreateTrackerRequest {
  name: string;
  icon: string;
  units: string;
  habitType: "HABIT_BUILDER" | "HABIT_BREAKER";
}

interface UpdateTrackerRequest {
  name?: string;
  icon?: string;
  units?: string;
  habitType?: "HABIT_BUILDER" | "HABIT_BREAKER";
}

router.get("/", async (req: Request, res: Response) => {
  try {
    const trackers = await prisma.tracker.findMany({
      include: {
        entries: {
          orderBy: { date: "desc" },
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(trackers);
  } catch (error) {
    console.error("Error fetching trackers:", error);
    res.status(500).json({ error: "Failed to fetch trackers" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const tracker = await prisma.tracker.findUnique({
      where: { id },
      include: {
        entries: {
          orderBy: { date: "asc" },
        },
      },
    });

    if (!tracker) {
      return res.status(404).json({ error: "Tracker not found" });
    }

    res.json(tracker);
  } catch (error) {
    console.error("Error fetching tracker:", error);
    res.status(500).json({ error: "Failed to fetch tracker" });
  }
});

router.post(
  "/",
  async (req: Request<{}, {}, CreateTrackerRequest>, res: Response) => {
    try {
      const { name, icon, units, habitType } = req.body;

      const tracker = await prisma.tracker.create({
        data: {
          name,
          icon,
          units,
          habitType,
        },
      });

      res.status(201).json(tracker);
    } catch (error) {
      console.error("Error creating tracker:", error);
      res.status(500).json({ error: "Failed to create tracker" });
    }
  }
);

router.put(
  "/:id",
  async (
    req: Request<{ id: string }, {}, UpdateTrackerRequest>,
    res: Response
  ) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const tracker = await prisma.tracker.update({
        where: { id },
        data: updateData,
      });

      res.json(tracker);
    } catch (error) {
      console.error("Error updating tracker:", error);
      res.status(500).json({ error: "Failed to update tracker" });
    }
  }
);

router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.tracker.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting tracker:", error);
    res.status(500).json({ error: "Failed to delete tracker" });
  }
});

export default router;

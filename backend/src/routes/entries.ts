import express, { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

interface CreateEntryRequest {
  trackerId: string;
  value: number;
  date?: string;
}

interface UpdateEntryRequest {
  value?: number;
  date?: string;
}

router.get(
  "/tracker/:trackerId",
  async (
    req: Request<
      { trackerId: string },
      {},
      {},
      { startDate?: string; endDate?: string }
    >,
    res: Response
  ) => {
    try {
      const { trackerId } = req.params;
      const { startDate, endDate } = req.query;

      let whereClause: any = { trackerId };

      if (startDate && endDate) {
        whereClause.date = {
          gte: new Date(startDate),
          lte: new Date(endDate),
        };
      }

      const entries = await prisma.entry.findMany({
        where: whereClause,
        orderBy: { date: "asc" },
      });

      res.json(entries);
    } catch (error) {
      console.error("Error fetching entries:", error);
      res.status(500).json({ error: "Failed to fetch entries" });
    }
  }
);

router.post(
  "/",
  async (req: Request<{}, {}, CreateEntryRequest>, res: Response) => {
    try {
      const { trackerId, value, date } = req.body;

      const entry = await prisma.entry.create({
        data: {
          trackerId,
          value: parseFloat(value.toString()),
          date: new Date(date || Date.now()),
        },
      });

      res.status(201).json(entry);
    } catch (error) {
      console.error("Error creating entry:", error);
      res.status(500).json({ error: "Failed to create entry" });
    }
  }
);

router.put(
  "/:id",
  async (
    req: Request<{ id: string }, {}, UpdateEntryRequest>,
    res: Response
  ) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const entry = await prisma.entry.update({
        where: { id },
        data: {
          ...updateData,
          ...(updateData.value && {
            value: parseFloat(updateData.value.toString()),
          }),
          ...(updateData.date && { date: new Date(updateData.date) }),
        },
      });

      res.json(entry);
    } catch (error) {
      console.error("Error updating entry:", error);
      res.status(500).json({ error: "Failed to update entry" });
    }
  }
);

router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.entry.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting entry:", error);
    res.status(500).json({ error: "Failed to delete entry" });
  }
});

export default router;

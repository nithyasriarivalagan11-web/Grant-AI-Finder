import { Router } from "express";
import { ai } from "@workspace/integrations-gemini-ai";
import { db } from "@workspace/db";
import { grantsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { GenerateGrantProposalBody } from "@workspace/api-zod";

const grantsRouter = Router();

grantsRouter.post("/grants/generate", async (req, res) => {
  const parseResult = GenerateGrantProposalBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { funding, researcher, idea } = parseResult.data;

  const prompt = `You are an expert grant proposal writer.

Analyze the following:
Funding Opportunity:
${funding}

Researcher Profile:
${researcher}

Project Idea:
${idea}

Generate a professional grant proposal including:

1. Title
2. Abstract
3. Objectives
4. Methodology
5. Budget Breakdown (table format)
6. Timeline (phases)
7. Alignment with funding agency priorities
8. Expected Impact

Make it formal, detailed, and submission-ready.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { maxOutputTokens: 8192 },
    });

    const fullText = response.text ?? "";

    const titleMatch = fullText.match(/^#\s+(.+)$/m) || fullText.match(/^(?:1\.|Title[:\s]+)(.+)$/im);
    const title = titleMatch ? titleMatch[1].trim().replace(/^\*+|\*+$/g, "") : "Grant Proposal";

    const abstractMatch = fullText.match(/(?:##?\s*)?Abstract\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const abstract = abstractMatch ? abstractMatch[1].trim() : "";

    const objectivesMatch = fullText.match(/(?:##?\s*)?Objectives?\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const objectives = objectivesMatch ? objectivesMatch[1].trim() : "";

    const methodologyMatch = fullText.match(/(?:##?\s*)?Methodology\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const methodology = methodologyMatch ? methodologyMatch[1].trim() : "";

    const budgetMatch = fullText.match(/(?:##?\s*)?Budget[^\n]*\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const budget = budgetMatch ? budgetMatch[1].trim() : "";

    const timelineMatch = fullText.match(/(?:##?\s*)?Timeline[^\n]*\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const timeline = timelineMatch ? timelineMatch[1].trim() : "";

    const alignmentMatch = fullText.match(/(?:##?\s*)?Alignment[^\n]*\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const alignment = alignmentMatch ? alignmentMatch[1].trim() : "";

    const impactMatch = fullText.match(/(?:##?\s*)?(?:Expected )?Impact[^\n]*\s*\n+([\s\S]+?)(?=\n##?\s|\n\d+\.|$)/i);
    const impact = impactMatch ? impactMatch[1].trim() : "";

    const [saved] = await db
      .insert(grantsTable)
      .values({
        funding,
        researcher,
        idea,
        title,
        abstract,
        objectives,
        methodology,
        budget,
        timeline,
        alignment,
        impact,
        fullText,
      })
      .returning();

    res.json({
      id: saved.id,
      title: saved.title,
      abstract: saved.abstract,
      objectives: saved.objectives,
      methodology: saved.methodology,
      budget: saved.budget,
      timeline: saved.timeline,
      alignment: saved.alignment,
      impact: saved.impact,
      fullText: saved.fullText,
      createdAt: saved.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error generating grant proposal");
    res.status(500).json({ error: "Failed to generate grant proposal" });
  }
});

grantsRouter.get("/grants/history", async (req, res) => {
  try {
    const history = await db
      .select({
        id: grantsTable.id,
        title: grantsTable.title,
        funding: grantsTable.funding,
        researcher: grantsTable.researcher,
        idea: grantsTable.idea,
        createdAt: grantsTable.createdAt,
      })
      .from(grantsTable)
      .orderBy(desc(grantsTable.createdAt))
      .limit(50);

    res.json(
      history.map((item) => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Error fetching grant history");
    res.status(500).json({ error: "Failed to fetch grant history" });
  }
});

export default grantsRouter;

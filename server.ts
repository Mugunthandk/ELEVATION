import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI SDK
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", aiConfigured: !!ai });
  });

  // AI Stylist & Marketplace Assistant API endpoint
  app.post("/api/gemini/assist", async (req, res) => {
    try {
      const { category, mode, userPrompt, productContext, season } = req.body;

      if (!ai) {
        // Fallback simulated response if GEMINI_API_KEY is not set
        return res.json({
          success: true,
          mode,
          category,
          recommendation: {
            title: `ELEVATION ${category.toUpperCase()} ${mode.toUpperCase()} Recommendation`,
            summary: `Curated styling and product analysis based on your preference: "${userPrompt}".`,
            stylingNotes: [
              "Balance dark textures with reflective metallic or warm linen accents.",
              "Layer structured outerwear with fluid silk or organic cotton silhouettes.",
              "Highlight key hero pieces with minimalist luxury framing."
            ],
            suggestedProductIds: ["p1", "p2", "p5"],
            seasonalPairingTip: `In ${season || 'this season'}, focus on high-contrast tone combinations and seasonal texture contrasts.`
          }
        });
      }

      const systemInstruction = `You are ELEVATION AI Stylist & Luxury Personal Concierge.
ELEVATION is an elite category-specific luxury design system & dynamic seasonal themes marketplace platform.
The user is asking for personalized recommendations in the category: "${category}".
Mode requested: "${mode}" (Options: "outfit_stylist", "shade_finder", "room_designer", "tech_configurator", "watch_concierge").
Active Season: "${season}".

Available Product Catalog Summary:
${JSON.stringify(productContext || [])}

Provide your response strictly as valid JSON matching this structure:
{
  "title": "Short editorial title for recommendation",
  "summary": "High-level luxury summary (2-3 sentences)",
  "stylingNotes": ["Bulleted advice line 1", "Bulleted advice line 2", "Bulleted advice line 3"],
  "suggestedProductIds": ["id1", "id2"],
  "seasonalPairingTip": "Seasonal styling tip tailored for the current season"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: userPrompt || `Provide top recommended build/look for ${category} in ${season} season.`,
        config: {
          systemInstruction,
          responseMimeType: "application/json"
        }
      });

      const responseText = response.text || "{}";
      let parsedJson = {};
      try {
        parsedJson = JSON.parse(responseText);
      } catch (e) {
        parsedJson = {
          title: "Personalized Recommendation",
          summary: responseText,
          stylingNotes: ["Focus on cohesive tones and clean visual hierarchy."],
          suggestedProductIds: [],
          seasonalPairingTip: `Elevate your ${season} aesthetic with statement pieces.`
        };
      }

      return res.json({
        success: true,
        mode,
        category,
        recommendation: parsedJson
      });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Failed to generate AI styling advice"
      });
    }
  });

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ELEVATION server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

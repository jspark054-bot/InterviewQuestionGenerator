import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateQuestionnaire } from "./services/openai";
import { questionnaireRequestSchema, insertQuestionnaireSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate questionnaire using OpenAI
  app.post("/api/questionnaires/generate", async (req, res) => {
    try {
      const validatedData = questionnaireRequestSchema.parse(req.body);
      
      const generatedQuestionnaire = await generateQuestionnaire(validatedData);
      
      // Save to storage
      const questionnaireData = {
        ...validatedData,
        questions: generatedQuestionnaire
      };
      
      const savedQuestionnaire = await storage.createQuestionnaire(questionnaireData);
      
      res.json({
        id: savedQuestionnaire.id,
        questionnaire: generatedQuestionnaire
      });
    } catch (error) {
      console.error("Error generating questionnaire:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "입력 데이터가 올바르지 않습니다.", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          message: error instanceof Error ? error.message : "질문지 생성 중 오류가 발생했습니다." 
        });
      }
    }
  });

  // Get questionnaire by ID
  app.get("/api/questionnaires/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const questionnaire = await storage.getQuestionnaire(id);
      
      if (!questionnaire) {
        return res.status(404).json({ message: "질문지를 찾을 수 없습니다." });
      }
      
      res.json(questionnaire);
    } catch (error) {
      console.error("Error fetching questionnaire:", error);
      res.status(500).json({ message: "질문지를 가져오는 중 오류가 발생했습니다." });
    }
  });

  // Get all questionnaires
  app.get("/api/questionnaires", async (req, res) => {
    try {
      const questionnaires = await storage.getAllQuestionnaires();
      res.json(questionnaires);
    } catch (error) {
      console.error("Error fetching questionnaires:", error);
      res.status(500).json({ message: "질문지 목록을 가져오는 중 오류가 발생했습니다." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

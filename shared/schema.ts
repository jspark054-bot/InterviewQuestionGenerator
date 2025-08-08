import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const questionnaires = pgTable("questionnaires", {
  id: serial("id").primaryKey(),
  purposes: text("purposes").array().notNull(), // Array of selected goals
  projectOverview: text("project_overview").notNull(),
  targetUser: text("target_user").notNull(),
  serviceType: text("service_type").notNull(), // "b2c" or "b2b"
  additionalInfo: text("additional_info"),
  questions: jsonb("questions").notNull(), // Array of question objects
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertQuestionnaireSchema = createInsertSchema(questionnaires).omit({
  id: true,
  createdAt: true,
});

export type InsertQuestionnaire = z.infer<typeof insertQuestionnaireSchema>;
export type Questionnaire = typeof questionnaires.$inferSelect;

// Types for the questionnaire generation request
export const questionnaireRequestSchema = z.object({
  purposes: z.array(z.string()).min(1, "최소 1개의 목표를 선택해주세요").max(3, "최대 3개까지 선택 가능합니다"),
  projectOverview: z.string().min(1),
  targetUser: z.string().min(1),
  serviceType: z.enum(["b2c", "b2b"]),
  additionalInfo: z.string().optional(),
});

export type QuestionnaireRequest = z.infer<typeof questionnaireRequestSchema>;

// Types for generated questions
export const questionSchema = z.object({
  id: z.string(),
  text: z.string(),
  category: z.enum(["rapport", "background", "core", "closing"]),
  order: z.number(),
});

export const generatedQuestionnaireSchema = z.object({
  rapport: z.array(questionSchema),
  background: z.array(questionSchema),
  core: z.array(questionSchema),
  closing: z.array(questionSchema),
});

export type Question = z.infer<typeof questionSchema>;
export type GeneratedQuestionnaire = z.infer<typeof generatedQuestionnaireSchema>;

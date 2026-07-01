import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// Published advertisement blocks rendered on the homepage. Separate from banners:
// ads are time-windowed (start/end date) promotional blocks.
export const advertisementsTable = pgTable("advertisements", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  linkUrl: text("link_url"),
  // homepage_hero | homepage_middle | homepage_bottom | doctors_listing | doctor_detail | shop | blog
  location: text("location").notNull().default("homepage_middle"),
  // Custom dimensions (override default height when set)
  customWidth: integer("custom_width"),
  customHeight: integer("custom_height"),
  // Desktop-specific dimensions
  desktopWidth: integer("desktop_width"),
  desktopHeight: integer("desktop_height"),
  // Mobile-specific dimensions
  mobileWidth: integer("mobile_width"),
  mobileHeight: integer("mobile_height"),
  // Targeting — stored as JSON string arrays e.g. '["Bangladesh","India"]'
  targetCountries: text("target_countries"),
  targetDivisions: text("target_divisions"),
  priority: integer("priority").notNull().default(0),
  startDate: timestamp("start_date", { withTimezone: true }),
  endDate: timestamp("end_date", { withTimezone: true }),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertAdvertisementSchema = createInsertSchema(advertisementsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertAdvertisement = z.infer<typeof insertAdvertisementSchema>;
export type Advertisement = typeof advertisementsTable.$inferSelect;

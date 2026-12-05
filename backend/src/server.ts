import "dotenv/config";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { Resend } from "resend";
import { z } from "zod";

const environmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  FRONTEND_ORIGIN: z.string()
    .default("http://localhost:5173")
    .transform((origins) => origins.split(",").map((origin) => origin.trim()))
    .pipe(z.array(z.string().url()).min(1)),
  RESEND_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().min(1),
  EMAIL_TO: z.string().email(),
});

const environment = environmentSchema.safeParse(process.env);
if (!environment.success) {
  console.error("Backend configuration is invalid. Check the required variables in backend/.env.");
  process.exit(1);
}

const config = environment.data;
const resend = new Resend(config.RESEND_API_KEY);
const app = express();

const bookingSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(5).max(40),
  serviceType: z.string().trim().min(1).max(120),
  date: z.string().datetime(),
  time: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
  location: z.enum(["studio", "client"]),
  address: z.string().trim().max(300).default(""),
  city: z.string().trim().max(100).default(""),
  state: z.string().trim().max(100).default(""),
  notes: z.string().trim().max(2000).default(""),
  policyAccepted: z.literal(true),
}).superRefine((booking, context) => {
  if (booking.location !== "client") return;

  for (const field of ["address", "city", "state"] as const) {
    if (!booking[field]) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: [field],
        message: `${field} is required for client-location bookings`,
      });
    }
  }
});

const trainingSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(5).max(40),
  program: z.preprocess(
    (value) => typeof value === "string" ? value.trim() : value,
    z.enum([
      "Foundation & Skin Prep",
      "Bridal Makeup Mastery",
      "Editorial & Event",
      "Glam looks",
      "Speed Makeup Techniques",
      "Complete Masterclass (All Programs)",
    ]),
  ),
  experience: z.enum(["beginner", "intermediate", "advanced"]),
  message: z.string().trim().max(2000).default(""),
  policyAccepted: z.literal(true),
});

const formatEmail = (fields: Array<[string, string]>) =>
  fields.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n");

const sendNotification = async (subject: string, text: string, replyTo: string) => {
  const { error } = await resend.emails.send({
    from: config.EMAIL_FROM,
    to: config.EMAIL_TO,
    replyTo,
    subject,
    text,
  });

  if (error) {
    const safeMessage = error.message.replace(
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
      "[redacted email]",
    );
    console.error("Email provider rejected a form notification:", error.name, safeMessage);
    return false;
  }

  return true;
};

app.use(helmet());
app.use(cors({ origin: config.FRONTEND_ORIGIN }));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

const formSubmissionLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many submissions. Please try again later." },
});

app.post("/api/booking", formSubmissionLimit, async (request, response, next) => {
  const parsed = bookingSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ success: false, message: "Please check the booking form and try again." });
    return;
  }

  const booking = parsed.data;
  const emailText = formatEmail([
    ["Full name", booking.fullName],
    ["Email", booking.email],
    ["Phone", booking.phone],
    ["Service", booking.serviceType],
    ["Preferred date", booking.date],
    ["Preferred time", booking.time],
    ["Location", booking.location === "studio" ? "Studio (Ikota Villa, Lekki)" : "Client location"],
    ["Address", booking.address],
    ["City", booking.city],
    ["State", booking.state],
    ["Additional notes", booking.notes],
    ["Booking policy accepted", "Yes"],
  ]);

  try {
    const sent = await sendNotification(
      `New appointment request from ${booking.fullName}`,
      emailText,
      booking.email,
    );
    if (!sent) {
      response.status(502).json({ success: false, message: "We couldn't send your request. Please try again later." });
      return;
    }

    response.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
});

app.post("/api/training", formSubmissionLimit, async (request, response, next) => {
  const parsed = trainingSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ success: false, message: "Please check the training form and try again." });
    return;
  }

  const training = parsed.data;
  const emailText = formatEmail([
    ["Full name", training.fullName],
    ["Email", training.email],
    ["Phone", training.phone],
    ["Training program", training.program],
    ["Experience level", training.experience],
    ["Additional information", training.message],
    ["Training policy accepted", "Yes"],
  ]);

  try {
    const sent = await sendNotification(
      `New training registration from ${training.fullName}`,
      emailText,
      training.email,
    );
    if (!sent) {
      response.status(502).json({ success: false, message: "We couldn't send your registration. Please try again later." });
      return;
    }

    response.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
});

app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  console.error("Unhandled API error:", error);
  response.status(500).json({ success: false, message: "An unexpected error occurred. Please try again later." });
});

app.listen(config.PORT, () => {
  console.log(`Finafusion API listening on port ${config.PORT}`);
});

import { z } from "zod";

const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[0-9]/, "Password must contain a number");

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: passwordSchema,
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

const trialStartSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

const forgotPasswordSchema = z.object({
  email: z.string().email()
});

const resetPasswordSchema = z.object({
  email: z.string().email(),
  code: z.string().min(4),
  newPassword: passwordSchema,
});

const verifyEmailSchema = z.object({
  email: z.string().email(),
  code: z.string().min(4)
});

const resendVerificationSchema = z.object({
  email: z.string().email()
});

const orderSchema = z.object({
  pair: z.string().regex(/^[A-Z]{3}\/[A-Z]{3}$/),
  side: z.enum(["buy", "sell"]),
  units: z.number().positive()
});

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  settings: z
    .object({
      baseCurrency: z.string().optional(),
      riskLevel: z.enum(["conservative", "moderate", "aggressive"]).optional(),
      notifications: z.boolean().optional()
    })
    .optional()
});

const recommendationSchema = z.object({
  pair: z.string().regex(/^[A-Z]{3}\/[A-Z]{3}$/),
  timeframe: z.string().min(2).optional(),
  currentPrice: z.number().positive().optional(),
  accountBalance: z.number().positive().optional(),
  riskPercent: z.number().positive().max(10).optional(),
  notes: z.string().optional()
});

const parseSchema = (schema, payload) => {
  const result = schema.safeParse(payload);
  if (!result.success) {
    return {
      error: result.error.issues.map((issue) => issue.message).join(", ")
    };
  }
  return { data: result.data };
};

export {
  forgotPasswordSchema,
  loginSchema,
  orderSchema,
  parseSchema,
  recommendationSchema,
  registerSchema,
  resendVerificationSchema,
  resetPasswordSchema,
  trialStartSchema,
  updateUserSchema,
  verifyEmailSchema
};

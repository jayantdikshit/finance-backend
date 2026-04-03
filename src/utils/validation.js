const { z } = require('zod');

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, "Password must be at least 6 chars"),
    name: z.string().min(2),
    role: z.enum(['ADMIN', 'ANALYST', 'VIEWER']).optional()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

const recordSchema = z.object({
    amount: z.number().positive(),
    type: z.enum(['INCOME', 'EXPENSE']),
    category: z.string().min(1),
    date: z.string().optional(),
    description: z.string().optional()
});

module.exports = { registerSchema, loginSchema, recordSchema };
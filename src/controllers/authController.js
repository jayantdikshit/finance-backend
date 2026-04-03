const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const { registerSchema, loginSchema } = require('../utils/validation');

exports.register = async(req, res, next) => {
    try {

        const validatedData = registerSchema.parse(req.body);
        const { email, password, name, role } = validatedData;

        const userExists = await prisma.user.findUnique({ where: { email } });
        if (userExists) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { email, name, password: hashedPassword, role: role || 'VIEWER' }
        });

        res.status(201).json({ success: true, message: "User created", userId: user.id });
    } catch (error) {
        res.status(400);
        next(error);

    }
};

exports.login = async(req, res, next) => {
    try {
        const { email, password } = loginSchema.parse(req.body);
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ success: true, token, user: { name: user.name, role: user.role } });
    } catch (error) {
        res.status(400);
        next(error);
    }
};
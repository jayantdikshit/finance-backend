const prisma = require('../config/db');

const getSummary = async() => {
    const records = await prisma.financialRecord.findMany();

    const totalIncome = records
        .filter(r => r.type === 'INCOME')
        .reduce((sum, r) => sum + r.amount, 0);

    const totalExpenses = records
        .filter(r => r.type === 'EXPENSE')
        .reduce((sum, r) => sum + r.amount, 0);

    const categoryWise = await prisma.financialRecord.groupBy({
        by: ['category'],
        _sum: { amount: true }
    });

    return {
        totalIncome,
        totalExpenses,
        netBalance: totalIncome - totalExpenses,
        categoryTotals: categoryWise,
        recentTransactions: records.slice(0, 5)
    };
};

module.exports = { getSummary };
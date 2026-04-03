const prisma = require('../config/db');

const createRecord = async(data, userId) => {
    return await prisma.financialRecord.create({
        data: {...data, userId }
    });
};

const getAllRecords = async(filters) => {
    const { type, category, startDate, endDate } = filters;
    const query = {};

    if (type) query.type = type;
    if (category) query.category = category;
    if (startDate && endDate) {
        query.date = { gte: new Date(startDate), lte: new Date(endDate) };
    }

    return await prisma.financialRecord.findMany({
        where: query,
        orderBy: { date: 'desc' }
    });
};

const updateRecord = async(id, data) => {
    return await prisma.financialRecord.update({
        where: { id },
        data
    });
};

const deleteRecord = async(id) => {
    return await prisma.financialRecord.delete({ where: { id } });
};

module.exports = { createRecord, getAllRecords, updateRecord, deleteRecord };
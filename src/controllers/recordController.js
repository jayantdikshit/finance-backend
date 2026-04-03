const recordService = require('../services/recordService');
const { recordSchema } = require('../utils/validation');

exports.addRecord = async(req, res, next) => {
    try {
        const validatedData = recordSchema.parse(req.body);
        const record = await recordService.createRecord(validatedData, req.user.id);
        res.status(201).json({ success: true, data: record });
    } catch (error) {
        res.status(400);
        next(error);
    }
};

exports.fetchAllRecords = async(req, res, next) => {
    try {
        const records = await recordService.getAllRecords(req.query);
        res.json({ success: true, data: records });
    } catch (error) {
        next(error);
    }
};

exports.updateRecord = async(req, res, next) => {
    try {
        const record = await recordService.updateRecord(req.params.id, req.body);
        res.json({ success: true, data: record });
    } catch (error) {
        next(error);
    }
};

exports.removeRecord = async(req, res, next) => {
    try {
        await recordService.deleteRecord(req.params.id);
        res.json({ success: true, message: "Record deleted successfully" });
    } catch (error) {
        next(error);
    }
};
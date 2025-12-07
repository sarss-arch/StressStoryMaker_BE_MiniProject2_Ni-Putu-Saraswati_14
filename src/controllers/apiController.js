const fs = require('fs');
const path = require('path');
const uniqid = require('uniqid');
const { evaluateStress, craftStory } = require('../utils/helpers');
const DATA_PATH = path.join(__dirname, '../../data/data.json');

const readData = () => {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    return [];
  }
};

const writeData = (arr) => {
  fs.writeFileSync(DATA_PATH, JSON.stringify(arr, null, 2), 'utf-8');
};

exports.submitAssess = (req, res, next) => {
  try {
    const { level, trigger = '', email } = req.body;
    const numLevel = Number(level);
    const category = evaluateStress(numLevel);
    const result = craftStory(numLevel, trigger, category);

    const payload = {
      id: uniqid(),
      level: numLevel,
      trigger,
      category,
      story: result.story,
      solution: result.solution,
      email: email || null,
      createdAt: new Date().toISOString()
    };

    const data = readData();
    data.unshift(payload);
    writeData(data);

    res.status(201).json({ success: true, data: payload });
  } catch (err) {
    next(err);
  }
};

exports.getAll = (req, res, next) => {
  try {
    const data = readData();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    next(err);
  }
};

exports.getByLevel = (req, res, next) => {
  try {
    const level = Number(req.params.level);
    const data = readData();
    const filtered = data.filter(d => d.level === level);
    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    next(err);
  }
};

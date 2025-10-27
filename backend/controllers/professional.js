const { getDb } = require('../db/connect');

const getProfessional = async (req, res) => {
  try {
    const db = getDb();
    const data = await db.collection('professional').findOne({});
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch professional data' });
  }
};

module.exports = { getProfessional };

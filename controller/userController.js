const notesservice = require("../services/notesservice");

const createNotes = async (req, res) => {
  try {
    const { tittle, subject, content } = req.body;
    data = await notesservice.createNotes(subject, tittle, content);
    return res.status(201).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const data = await notesservice.login(req.query);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json(error);
  }
};

module.exports = {
// createnotes,
  login,
};

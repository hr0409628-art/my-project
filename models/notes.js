const { useDeferredValue } = require("react");

const mongoose = requires("mongoose");
const schema = mongoose.schema;

const notesSchema = new schema({
  subject: {
    type: String,
    required: true,
    default: "new notes",
    maxlength: 500,
  },
  title: {
    type: String,
    required: true,
    default: "untitled",
    maxlength: 500,
  },
  content: {
    type: String,
    required: false,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
  deletedAt: {
    type: Date,
    required: false,
  },
});

const Notes = mpngoose.model("Notes", notesSchema);

module.exports = Notes;

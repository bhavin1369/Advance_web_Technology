const db = require("../config/db");

const Student = {
  getAll: (callback) => {
    db.query("SELECT * FROM student_tb", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM student_tb WHERE stu_id = ?", [id], callback);
  },

  create: (data, callback) => {
    db.query("INSERT INTO student_tb SET ?", data, callback);
  },

  update: (id, data, callback) => {
    db.query("UPDATE student_tb SET ? WHERE stu_id = ?", [data, id], callback);
  },

  delete: (id, callback) => {
    db.query("DELETE FROM student_tb WHERE stu_id = ?", [id], callback);
  },
};

module.exports = Student;

const Student = require("../models/studentModel");

exports.getAllStudents = (req, res) => {
    Student.getAll((err, results) => {
        if (err) throw err;
        res.render("index", { students: results });
    });
};

exports.showAddForm = (req, res) => {
    res.render("add");
};

exports.createStudent = (req, res) => {
    const data = req.body;
    Student.create(data, (err) => {
        if (err) throw err;
        res.redirect("/");
    });
};

exports.showEditForm = (req, res) => {
    const id = req.params.id;
    Student.getById(id, (err, results) => {
        if (err) throw err;
        res.render("edit", { student: results[0] });
    });
};

exports.updateStudent = (req, res) => {
    const id = req.params.id;
    const data = req.body;

    Student.update(id, data, (err) => {
        if (err) throw err;
        res.redirect("/");
    });
};

exports.deleteStudent = (req, res) => {
    const id = req.params.id;
    Student.delete(id, (err) => {
        if (err) throw err;
        res.redirect("/");
    });
};
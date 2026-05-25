import {
    getStudents,
    getTeachers,
    createStudent,
    getStudent,
    deleteStudent,
    updateStudent,
    getTeacher,
    updateTeacher,
    deleteTeacher
} from "./service.js";

export const Students = async (req, res) => {
    try {
        const result = await getStudents(req.pagination); // Pass pagination configurations
        res.send({
            status: 1,
            students: result.data,
            pagination: result.meta,
            message: "Students fetched successfully"
        });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const create = async (req, res) => {
    try {
        const data = await createStudent(req.body);
        res.send({ status: 1, student: data, message: "Student created successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const getStudentById = async (req, res) => {
    try {
        const data = await getStudent(req.params.id);
        res.send({ status: 1, student: data, message: "Student fetched successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const deleteStudenetById = async (req, res) => {
    try {
        await deleteStudent(req.params.id);
        res.send({ status: 1, message: "Student deleted successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const updateStudentById = async (req, res) => {
    try {
        const data = await updateStudent(req.params.id, req.body);
        res.send({ status: 1, student: data, message: "Student updated successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const Allteachers = async (req, res) => {
    try {
        const result = await getTeachers(req.pagination); // Pass pagination configurations
        res.send({
            status: 1,
            teachers: result.data,
            pagination: result.meta,
            message: "Teachers fetched successfully"
        });
    } catch (err) {
        res.send({ status: 0, message: err.message });
    }
};

export const teacherById = async (req, res) => {
    const id = req.params.id;
    try {
        const data = await getTeacher(id);
        res.send({ status: 1, teacher: data, message: "Teacher fetched successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message })
    }
}

export const updateTeacherById = async (req, res) => {
    try {
        const data = await updateTeacher(req.params.id, req.body);
        res.send({ status: 1, teacher: data, message: "Teacher updated successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message })
    }
}

export const deleteTeacherById = async (req, res) => {
    try {
        const data = await deleteTeacher(id);
        res.send({ status: 1, teacher: data, message: "Teacher deleted successfully" });
    } catch (err) {
        res.send({ status: 0, message: err.message })
    }
}


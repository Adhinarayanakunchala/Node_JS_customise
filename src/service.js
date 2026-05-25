import bcrypt from "bcryptjs"; // Import bcrypt to verify dynamic hashed passwords securely
import prisma from "./prisma.js";

export const Login = async (data) => {
    if (!data.name || !data.password) {
        throw new Error("All fields (name, password) are required");
    }

    const { name, password } = data;

    const user = await prisma.user.findFirst({
        where: { username: name.toLowerCase() }
    });

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    return { success: true, message: "Login successful" };
};

export const getStudents = async (pagination) => {
    if (!pagination) {
        const data = await prisma.student.findMany();
        return { data, meta: null };
    }

    const { page, limit, skip } = pagination;
    const [data, total] = await Promise.all([
        prisma.student.findMany({
            skip,
            take: limit
        }),
        prisma.student.count()
    ]);

    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
        data,
        meta: {
            totalRecords: total,
            totalPages: totalPages,
            page: page,
            limit: limit,
            next: hasNextPage,
            prev: hasPrevPage
        }
    };
};

export const createStudent = async (data) => {
    if (!data.name || !data.age || !data.city) {
        throw new Error("All fields (name, age, city) are required");
    }

    if (Number(data.age) < 18) {
        throw new Error("Age must be greater than or equal to 18");
    }

    return await prisma.student.create({
        data: {
            name: data.name,
            age: Number(data.age),
            city: data.city
        }
    });
};

export const getStudent = async (id) => {
    const numericId = Number(id);
    const student = await prisma.student.findUnique({
        where: { id: numericId }
    });

    if (!student) {
        throw new Error("Student not found");
    }
    return student;
};

export const deleteStudent = async (id) => {
    const numericId = Number(id);

    const student = await prisma.student.findUnique({
        where: { id: numericId }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    await prisma.student.delete({
        where: { id: numericId }
    });

    return { success: true };
};

export const updateStudent = async (id, updateData) => {
    const numericId = Number(id);

    const student = await prisma.student.findUnique({
        where: { id: numericId }
    });

    if (!student) {
        throw new Error("Student not found");
    }

    return await prisma.student.update({
        where: { id: numericId },
        data: {
            name: updateData.name,
            age: updateData.age ? Number(updateData.age) : undefined,
            city: updateData.city
        }
    });
};

export const getTeachers = async (pagination) => {
    if (!pagination) {
        const data = await prisma.teacher.findMany();
        return { data, meta: null };
    }

    const { page, limit, skip } = pagination;
    const [data, total] = await Promise.all([
        prisma.teacher.findMany({
            skip,
            take: limit
        }),
        prisma.teacher.count()
    ]);

    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return {
        data,
        meta: {
            totalRecords: total,
            totalPages: totalPages,
            page: page,
            limit: limit,
            next: hasNextPage,
            prev: hasPrevPage
        }
    };
};

export const getTeacher = async (id) => {
    const numericId = Number(id);
    const teacher = await prisma.teacher.findUnique({
        where: { id: numericId }
    });

    if (!teacher) {
        throw new Error("Teacher not found");
    }
    return teacher;
};

export const updateTeacher = async (id, data) => {
    const numericId = Number(id);
    const teacher = await prisma.teacher.findUnique({
        where: { id: numericId }
    });
    if (!teacher) {
        throw new Error("Teacher not found");
    }
    return await prisma.teacher.update({
        where: { id: numericId },
        data: {
            name: data.name ? data.name : teacher.name,
            age: data.age ? Number(data.age) : teacher.age,
            city: data.city ? data.city : teacher.city
        }
    });
};

export const deleteTeacher = async (id) => {
    const numericId = Number(id);
    const teacher = await prisma.teacher.findUnique({
        where: { id: numericId }
    });
    if (!teacher) {
        throw new Error("Teacher not found");
    }
    await prisma.teacher.delete({
        where: { id: numericId }
    });
    return { success: true };
};

export const createTeacher = async (data) => {
    if (!data.name || !data.age || !data.city) {
        throw new Error("All fields are required");
    }
    return await prisma.teacher.create({
        data: {
            name: data.name,
            age: Number(data.age),
            city: data.city
        }
    });
};
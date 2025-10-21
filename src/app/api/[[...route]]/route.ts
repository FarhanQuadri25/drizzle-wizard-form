import { db } from '@/drizzle/db';
import { studentsTable } from '@/drizzle/schema';
import { Hono } from 'hono'
import { handle } from 'hono/vercel';

// export const runtime = 'edge';

const app = new Hono().basePath('/api');

app.get('/hello', (c) => {
    return c.json({
        message: 'Hello Next.js!',
    });
});

// GET all students
app.get('/get-students', async (c) => {
    try {
        const students = await db.select().from(studentsTable);
        return c.json(students);
    } catch (err) {
        console.error('GET /get-students error:', err);
        return c.json({ error: 'Failed to fetch students' }, 500);
    }
});


// POST a new student
type CreateStudentPayload = {
    firstName: string;
    lastName: string;
    dateOfBirth: string; // 'YYYY-MM-DD'
    gender: string;
    email: string;
    phoneNumber: string;
    addressLine1: string;
    addressLine2?: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    enrollmentNumber: string;
    course: string;
    yearOfAdmission: number;
    currentYear: number;
    guardianName?: string | null;
    guardianContact?: string | null;
    isActive?: boolean;
    notes?: string | null;
};

app.post('/create-student', async (c) => {
    try {
        const {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            email,
            phoneNumber,
            addressLine1,
            addressLine2,
            city,
            state,
            postalCode,
            country,
            enrollmentNumber,
            course,
            yearOfAdmission,
            currentYear,
            guardianName,
            guardianContact,
            isActive = true,
            notes,
        }: CreateStudentPayload = await c.req.json();

        const newStudent = await db
            .insert(studentsTable)
            .values({
                firstName,
                lastName,
                dateOfBirth,
                gender,
                email,
                phoneNumber,
                addressLine1,
                addressLine2: addressLine2 || null,
                city,
                state,
                postalCode,
                country,
                enrollmentNumber,
                course,
                yearOfAdmission,
                currentYear,
                guardianName: guardianName || null,
                guardianContact: guardianContact || null,
                isActive,
                notes: notes || null,
            })
            .returning();

        return c.json(newStudent);
    } catch (err) {
        console.error(err);
        return c.json({ error: 'Failed to create student' }, 500);
    }
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const PATCH = handle(app);
export const DELETE = handle(app);
// hooks/useStudents.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

// Define the Student type based on your studentsTable
export interface Student {
    id: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string; // or Date if you convert it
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
    isActive: boolean;
    notes?: string | null;
}

// Payload type for creating a new student
export type CreateStudentPayload = Omit<Student, 'id'>;

export const useGetStudents = () => {
    return useQuery<Student[]>({
        queryKey: ['students'],
        queryFn: async () => {
            const students = await api.get('get-students').json<Student[]>();
            return students;
        },
        staleTime: 1000 * 60,
    });
};

export const useCreateStudent = () => {
    const queryClient = useQueryClient();

    return useMutation<Student, unknown, CreateStudentPayload>({
        mutationKey: ['create-student'],
        mutationFn: async (newStudent: CreateStudentPayload) => {
            const createdStudent = await api
                .post('create-student', { json: newStudent })
                .json<Student>();
            return createdStudent;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['students'] });
        },
    });
};

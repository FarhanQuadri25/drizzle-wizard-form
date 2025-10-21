"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Check, Loader2, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  useGetStudents,
  useCreateStudent,
  CreateStudentPayload,
} from "@/hooks/use-students";

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Please select a gender"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  addressLine1: z.string().min(5, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  country: z.string().min(2, "Country is required"),
  enrollmentNumber: z.string().min(1, "Enrollment number is required"),
  course: z.string().min(2, "Course name is required"),
  yearOfAdmission: z.coerce.number().min(1950).max(new Date().getFullYear()),
  currentYear: z.coerce.number().min(1).max(10),
  guardianName: z.string().optional(),
  guardianContact: z.string().optional(),
  isActive: z.boolean().default(true),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const formSteps = [
  {
    id: 1,
    title: "Personal Information",
    description: "Basic personal details",
  },
  {
    id: 2,
    title: "Address",
    description: "Contact and location information",
  },
  {
    id: 3,
    title: "Academic Information",
    description: "Educational details and enrollment",
  },
];

export default function EnrollmentForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const { data: students, isLoading: studentsLoading } = useGetStudents();
  const createStudent = useCreateStudent();
  const { theme, setTheme } = useTheme();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      email: "",
      phoneNumber: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      enrollmentNumber: "",
      course: "",
      yearOfAdmission: new Date().getFullYear(),
      currentYear: 1,
      guardianName: "",
      guardianContact: "",
      isActive: true,
      notes: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const payload: CreateStudentPayload = {
        ...data,
        addressLine2: data.addressLine2 || null,
        guardianName: data.guardianName || null,
        guardianContact: data.guardianContact || null,
        notes: data.notes || null,
      };

      await createStudent.mutateAsync(payload);
      form.reset();
      setCurrentStep(1);
      alert("Student enrolled successfully!");
    } catch (error) {
      console.error("Enrollment error:", error);
      alert("Failed to enroll student. Please try again.");
    }
  };

  const handleNext = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];

    if (currentStep === 1) {
      fieldsToValidate = [
        "firstName",
        "lastName",
        "dateOfBirth",
        "gender",
        "email",
        "phoneNumber",
      ];
    } else if (currentStep === 2) {
      fieldsToValidate = [
        "addressLine1",
        "city",
        "state",
        "postalCode",
        "country",
      ];
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Student Enrollment</h1>
          <p className="text-muted-foreground mt-1">
            Complete the form to enroll a new student
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="h-10 w-10"
        >
          <Sun className="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Enrollment Form */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {formSteps.map((step, index) => (
                <div key={step.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-semibold transition-all ${
                        currentStep > step.id
                          ? "border-green-600 bg-green-600 text-white dark:border-green-500 dark:bg-green-500"
                          : currentStep === step.id
                            ? "border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500"
                            : "bg-background text-muted-foreground border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {currentStep > step.id ? (
                        <Check className="h-6 w-6" />
                      ) : (
                        step.id
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <p
                        className={`text-sm font-medium ${
                          currentStep >= step.id
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < formSteps.length - 1 && (
                    <div
                      className={`mx-4 h-0.5 flex-1 ${
                        currentStep > step.id
                          ? "bg-green-600 dark:bg-green-500"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Form {...form}>
            <Card>
              <CardContent className="space-y-6 pt-6">
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold">
                        Personal Information
                      </h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                        Please provide your basic personal details
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gender *</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="john.doe@example.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="+1 (555) 000-0000"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold">
                        Address Information
                      </h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                        Please provide your contact and location details
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="addressLine1"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>Address Line 1 *</FormLabel>
                            <FormControl>
                              <Input placeholder="123 Main Street" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="addressLine2"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>Address Line 2</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Apartment, suite, etc. (optional)"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input placeholder="New York" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State/Province *</FormLabel>
                            <FormControl>
                              <Input placeholder="NY" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="postalCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postal Code *</FormLabel>
                            <FormControl>
                              <Input placeholder="10001" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country *</FormLabel>
                            <FormControl>
                              <Input placeholder="United States" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold">
                        Academic Information
                      </h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                        Please provide your educational details and enrollment
                        information
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="enrollmentNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Enrollment Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="EN2024001" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="course"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Course *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Computer Science"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="yearOfAdmission"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Year of Admission *</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="2024"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="currentYear"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Year *</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="1"
                                min="1"
                                max="10"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="guardianName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Guardian Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Jane Doe (optional)"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="guardianContact"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Guardian Contact</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="+1 (555) 000-0000 (optional)"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="isActive"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-y-0 space-x-3 rounded-md border p-4">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>Active Enrollment</FormLabel>
                              <p className="text-muted-foreground text-sm">
                                Check if the student is currently active
                              </p>
                            </div>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem className="md:col-span-2">
                            <FormLabel>Additional Notes</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any additional information or special requirements..."
                                className="min-h-[100px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-between border-t pt-6">
                  <Button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    variant="outline"
                    disabled={currentStep === 1}
                    className="min-w-[100px]"
                  >
                    Previous
                  </Button>

                  {currentStep < 3 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="min-w-[100px]"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={form.handleSubmit(onSubmit)}
                      disabled={createStudent.isPending}
                      className="min-w-[100px]"
                    >
                      {createStudent.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit"
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </Form>
        </div>

        {/* Students List */}
        <div className="lg:col-span-1">
          <Card className="bg-background rounded-lg border shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Enrolled Students
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
                {students?.length || 0} student(s) enrolled
              </CardDescription>
            </CardHeader>

            <CardContent>
              {studentsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-gray-700 dark:text-gray-200" />
                </div>
              ) : students && students.length > 0 ? (
                <div className="max-h-[600px] space-y-4 overflow-y-auto">
                  {students.map((student: any) => (
                    <Card
                      key={student.id}
                      className="rounded-lg border border-gray-200 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-gray-700"
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold text-gray-900 dark:text-gray-100">
                          {student.firstName} {student.lastName}
                        </CardTitle>
                        <CardDescription className="text-xs text-gray-500 dark:text-gray-400">
                          {student.enrollmentNumber}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <div>
                          <span className="font-medium">Course:</span>{" "}
                          {student.course}
                        </div>
                        <div>
                          <span className="font-medium">Year:</span>{" "}
                          {student.currentYear}
                        </div>
                        <div>
                          <span className="font-medium">Email:</span>{" "}
                          {student.email}
                        </div>
                        <div>
                          <span className="font-medium">Phone:</span>{" "}
                          {student.phoneNumber}
                        </div>
                        <div>
                          <span className="font-medium">Address:</span>{" "}
                          {student.addressLine1}
                          {student.addressLine2
                            ? `, ${student.addressLine2}`
                            : ""}
                          , {student.city}, {student.state} -{" "}
                          {student.postalCode}, {student.country}
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>{" "}
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              student.isActive
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                            }`}
                          >
                            {student.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                        {student.notes && (
                          <div>
                            <span className="font-medium">Notes:</span>{" "}
                            {student.notes}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground py-8 text-center text-sm dark:text-gray-400">
                  No students enrolled yet
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

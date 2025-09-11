import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const baseUrl = "https://localhost:7003/api/";

const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl,
  prepareHeaders: (headers: Headers, { endpoint }: { endpoint: string }) => {
    // Sadece login ve register endpointlerinde token gönderme
    const lowerEndpoint = endpoint.toLowerCase();
    if (lowerEndpoint !== "login" && lowerEndpoint !== "register") {
      const token = Cookies.get("accessToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
    }
    return headers;
  },
});

export const api = createApi({
  reducerPath: "api",
  keepUnusedDataFor: 1,
  baseQuery: baseQuery,
  tagTypes: [
    "Language",
    "Announcement",
    "AnnouncementType",
    "Gallery",
    "Video",
    "Auth",
    "Students",
    "Teachers",
    "Courses",
  ], // Cache
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: "Auth/login",
        method: "POST",
        body: data,
      }),
    }),
    register: builder.mutation({
      query: (data) => ({
        url: "auth/register",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),
    // Student endpoints
    getStudents: builder.query({
      query: () => ({
        url: "Students",
        method: "GET",
      }),
      providesTags: ["Students"],
    }),
    getStudentById: builder.query({
      query: (id: string) => ({
        url: `students/${id}`,
        method: "GET",
      }),
      providesTags: ["Students"],
    }),
    createStudent: builder.mutation({
      query: (data) => ({
        url: "Students",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Students"],
    }),
    updateStudent: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `students/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Students"],
    }),
    deleteStudent: builder.mutation({
      query: (id: string) => ({
        url: `students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Students"],
    }),
    // Teacher endpoints
    getTeachers: builder.query({
      query: () => ({
        url: "Teachers",
        method: "GET",
      }),
      providesTags: ["Teachers"],
    }),
    createTeacher: builder.mutation({
      query: (data) => ({
        url: "teachers",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Teachers"],
    }),
    updateTeacher: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `teachers/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Teachers"],
  }),
  getCourses: builder.query({
    query: () => ({
      url: "Courses",
      method: "GET",
    }),
    providesTags: ["Courses"],
  }),
  createCourse: builder.mutation({
    query: (data) => ({
      url: "Courses",
      method: "POST",
      body: data,
    }),
    invalidatesTags: ["Courses"],
  }),
  updateCourse: builder.mutation({  
    query: ({ id, ...data }) => ({
      url: `Courses/${id}`,
      method: "PUT",
      body: data,
    }),
    invalidatesTags: ["Courses"],
  }),
  changeStatusCourse: builder.mutation({  
    query: ({ id, ...data }) => ({
      url: `Courses/${id}/status`,
      method: "PUT",
      body: data,
    }),
    invalidatesTags: ["Courses"],
  }),
  }),
});

export const { 
  useLoginMutation, 
  useRegisterMutation,
  useGetStudentsQuery,
  useGetStudentByIdQuery,
  useCreateStudentMutation,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
  useGetTeachersQuery,
  useCreateTeacherMutation,
  useUpdateTeacherMutation,
  useGetCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useChangeStatusCourseMutation,
} = api;

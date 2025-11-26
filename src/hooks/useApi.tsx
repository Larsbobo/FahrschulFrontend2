import type { Student, Teacher } from "@/components/types/entityTypes";

const useApi = () => {
  const apiUrl = "http://localhost:8080/api/";

  const getCurrentUser = async () => {
    try {
      const response = await fetch(apiUrl + "users/me", {  // Updated to match your backend endpoint
        headers: {
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch current user");
      }

      return await response.json();
    } catch (error) { 
      console.error(error);
      throw error;
    }
  };

  const getStudents = async () => {
    console.log(localStorage.getItem("identityToken"));
    try {
      const response = await fetch(apiUrl + "students", { 
        headers: {
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const getStudentById = async (id: number) => {
    try {
      const response = await fetch(apiUrl + `students/${id}`, { 
        headers: {
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch student");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const createStudent = async (studentData: Student) => {
    try {
      const response = await fetch(apiUrl + "students/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error("Failed to create student");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const createTeacher = async (teacherData: Teacher) => {
    try {
      const response = await fetch(apiUrl + "teachers/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
        body: JSON.stringify(teacherData),
      });

      if (!response.ok) {
        throw new Error("Failed to create teacher");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  
  const getTeacherById = async (id: number) => {
    try {
      const response = await fetch(apiUrl + `teachers/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch teacher");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const getTeachers = async () => {
    try {
      const response = await fetch(apiUrl + "teachers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch teachers");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const deleteStudent = async (student: Student) => {
    try {
      const response = await fetch(`${apiUrl}students/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
        body: JSON.stringify(student),
      });

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const deleteTeacher = async (teacher: Teacher) => {
    try {
      const response = await fetch(`${apiUrl}teachers/delete`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("identityToken")}`,
        },
        body: JSON.stringify(teacher),
      });

      if (!response.ok) {
        throw new Error("Failed to delete teacher");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };


  return { getCurrentUser, getStudents, getStudentById, createStudent, createTeacher, getTeachers, deleteStudent, deleteTeacher, getTeacherById };
};

export default useApi;

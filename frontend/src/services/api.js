import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json",
    },
});
// Automatically attach JWT token to API requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export const registerUser = async (userData) => {
    try {
        const response = await api.post("/auth/register", userData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};
export const loginUser = async (credentials) => {
    try {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchInternships = async () => {
    try {
        const response = await api.get("/internships");
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchInternshipById = async (id) => {
    try {
        const response = await api.get(`/internships/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const getMyApplications = async () => {
    try {
        const response = await api.get("/internships/my-applications");
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const applyToInternship = async (internshipId, coverLetter = "") => {
    try {
        const response = await api.post(
            `/internships/${internshipId}/apply`,
             { coverLetter });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const getMyInternships = async () => {
    try {
        const response = await api.get("/internships/my-internships");
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const closeInternship = async (internshipId) => {
    try {
        const response = await api.patch(`/internships/${internshipId}/close`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const updateInternship = async (internshipId, updatedData) => {
    try {
        const response = await api.patch(`/internships/${internshipId}`, updatedData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};
// Fetch applications received by the recruiter
export const getRecruiterApplicants = async () => {
  try {
    const response = await api.get(
      "/internships/recruiter/applications"
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Update application status
export const updateApplicationStatus = async (
  applicationId,
  status
) => {
  try {
    const response = await api.patch(
      `/internships/applications/${applicationId}/status`,
      { status }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
// Fetch logged-in user's profile
export const getMyProfile = async () => {
    try {
        const response = await api.get("/users/me");
        return response.data;
    } catch(error){
        throw error.response?.data || error;
    }
};
// Update logged-in user's profile
export const updateMyProfile = async (profileData) => {
    try {
        const response = await api.patch("/users/profile", profileData);
        return response.data;
    } catch (error){
        throw error.response?.data || error;
    }
};

export const uploadResume = async (formData) => {
  try {
    const response = await api.post("/users/resume", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export default api;
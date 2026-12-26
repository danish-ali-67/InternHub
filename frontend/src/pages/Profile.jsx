import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile, uploadResume } from "../services/api";
function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getMyProfile();
        setProfile(response.user);
      } catch (err) {
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleEdit = () => {
    setNameInput(profile.name);
    setSkillsInput(profile.skills?.join(", ") || "");
    setIsEditing(true);
    setSuccess("");
    setError("");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setNameInput(profile.name);
    setSkillsInput(profile.skills?.join(", ") || "");
    setError("");
  };

  const handleSave = async () => {
    if (!nameInput.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedData = {
        name: nameInput.trim(),
        skills: skillsInput
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== ""),
      };

      const response = await updateMyProfile(updatedData);

      setProfile(response.user);
      setIsEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.log("Profile update error:", err);
      setError(
        err.message || "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };
  // function that handles the actual PDF upload.
  const handleResumeUpload = async () => {
    console.log("Resume state:", resumeFile);
  if (!resumeFile) {
    setError("Please select a PDF file first.");
    return;
  }

  if (resumeFile.size > 5 * 1024 * 1024) {
    setError("PDF size must be less than 5 MB.");
    return;
  }

  if (resumeFile.type !== "application/pdf") {
    setError("Only PDF files are allowed.");
    return;
  }

  try {
    setUploadingResume(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("resume", resumeFile);

    const response = await uploadResume(formData);

    setProfile(response.user);
    setResumeFile(null);
    setSuccess("Resume uploaded successfully!");
  } catch (err) {
    setError(err.message || "Resume upload failed.");
  } finally {
    setUploadingResume(false);
  }
};

  if (loading) {
    return <div className="page">Loading profile...</div>;
  }

  if (error && !profile) {
    return <div className="page">{error}</div>;
  }

  if (!profile) {
    return <div className="page">Profile not found.</div>;
  }

  const userInitial =
    profile.name?.trim()?.charAt(0).toUpperCase() || "U";

  return (
    <div className="profile-page">

      {/* Page Heading */}
      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>
            Manage your personal information and professional details.
          </p>
        </div>

        {!isEditing && (
          <button
            className="edit-profile-btn"
            onClick={handleEdit}
          >
            <span>✎</span> Edit Profile
          </button>
        )}
      </div>

      {/* Success and Error Messages */}
      {success && (
        <div className="profile-success">
          ✓ {success}
        </div>
      )}

      {error && (
        <div className="profile-error">
          {error}
        </div>
      )}

      <div className="profile-card">

        {/* Edit Form */}
        {isEditing && (
          <div className="profile-edit-form">
            <div className="profile-edit-heading">
              <div>
                <h3>Edit Your Profile</h3>
                <p>Update your personal and professional details.</p>
              </div>
              <span className="edit-icon">✎</span>
            </div>

            <div className="profile-edit-field">
              <label>Full Name</label>
              <input
                className="profile-edit-input"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="profile-edit-field">
              <label>Skills</label>
              <input
                className="profile-edit-input"
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                placeholder="e.g. React, Node.js, MongoDB"
              />
              <small>Separate each skill with a comma.</small>
            </div>
              <div className="resume-upload-area">
                <label htmlFor="resume-upload">
                 {profile.resume ? "Replace Resume (PDF)" : "Upload Resume (PDF)"}
                </label>

            <input
              id="resume-upload"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => setResumeFile(e.target.files[0] || null)}
            />

            {resumeFile && (
              <p className="selected-resume">
                Selected: {resumeFile.name}
              </p>
            )}

            <button
              type="button"
              className="resume-upload-btn"
              onClick={handleResumeUpload}
              disabled={uploadingResume || !resumeFile}
            >
              {uploadingResume ? "Uploading..." : "Upload PDF"}
            </button>

             <small>PDF only. Maximum file size: 5 MB.</small>
          </div>
          
            <div className="profile-edit-actions">
              <button
                type="button"
                className="profile-save-btn"
                disabled={saving}
                onClick={handleSave}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="profile-cancel-btn"
                disabled={saving}
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-large">
            {userInitial}
          </div>

          <div className="profile-header-info">
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>
            <span className="profile-role">
              {profile.role}
            </span>
          </div>
        </div>

        <hr />

        {/* Personal Information */}
        <div className="profile-section">
          <h3>Personal Information</h3>

          <div className="profile-info-grid">
            <div>
              <label>Full Name</label>
              <p>{profile.name}</p>
            </div>

            <div>
              <label>Email Address</label>
              <p>{profile.email}</p>
            </div>

            <div>
              <label>Account Type</label>
              <p>{profile.role}</p>
            </div>
          </div>
        </div>

        <hr />

        {/* Skills */}
        <div className="profile-section">
          <h3>My Skills</h3>

          <div className="profile-skills">
            {profile.skills?.length > 0 ? (
              profile.skills.map((skill, index) => (
                <span
                  className="profile-skill-tag"
                  key={index}
                >
                  {skill}
                </span>
              ))
            ) : (
              <p>No skills added yet.</p>
            )}
          </div>
        </div>

        <hr />

        {/* Resume */}
        <div className="profile-section">
         <h3>My Resume</h3>

         {profile.resume ? (
         <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="profile-resume-link"
        >
          View Resume ↗
       </a>
      ) : (
        <p>No resume uploaded yet.</p>
      )}

      
        </div>

      </div>
    </div>
  );
}

export default Profile;

import { useEffect, useState } from "react";
import { getProfile } from "../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);

  const handleDownloadReport = () => {
  const authUser = JSON.parse(
    localStorage.getItem("fitgenai_auth")
  );

  window.open(
    `http://127.0.0.1:5000/download-report/${authUser.user_id}`,
    "_blank"
  );
};

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
);
        console.log("AUTH USER:", authUser);

      console.log("AUTH USER:", authUser);

      const res = await getProfile(authUser.user_id);

      console.log("PROFILE RESPONSE:", res.data);

      setProfile(res.data.profile);
    } catch (error) {
      console.error("PROFILE ERROR:", error);
    }
  };

  fetchProfile();
}, []);

  if (!profile) {
    return <h2>Loading Profile...</h2>;
  }

  return (
  <div
    style={{
      paddingTop: "90px",
      minHeight: "100vh",
      paddingBottom: "4rem",
    }}
  >
    {/* Header */}
    <div
      style={{
        textAlign: "center",
        marginBottom: "3rem",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(0,255,135,0.1)",
          border: "1px solid rgba(0,255,135,0.3)",
          color: "#00ff87",
          padding: "6px 16px",
          borderRadius: "100px",
          fontSize: "0.8rem",
          fontWeight: 600,
          marginBottom: "1rem",
        }}
      >
        👤 User Profile
      </div>

      <h1
        style={{
          fontSize: "3rem",
          fontWeight: 800,
        }}
      >
        Welcome, {profile.name}
      </h1>

      <p
        style={{
          color: "#8892a4",
          fontSize: "1.05rem",
        }}
      >
        Manage and view your fitness profile
      </p>
    </div>

    {/* Profile Card */}
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          background: "rgba(10,25,47,0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: "24px",
          padding: "2rem",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        <h2
          style={{
            marginBottom: "2rem",
            fontSize: "1.5rem",
          }}
        >
          Account Information
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "1.5rem",
          }}
        >
          <InfoCard title="Name" value={profile.name} />
          <InfoCard title="Email" value={profile.email} />
          <InfoCard title="Goal" value={profile.goal} />
          <InfoCard title="Activity Level" value={profile.activity_level} />
          <InfoCard title="Weight" value={`${profile.weight} kg`} />
          <InfoCard title="Height" value={`${profile.height} cm`} />
          <InfoCard
            title="Target Calories"
            value={`${Math.round(profile.target_calories)} kcal`}
          />
          <InfoCard
            title="Joined"
            value={new Date(profile.created_at).toLocaleDateString()}
          />
        </div>
        <div
  style={{
    textAlign: "center",
    marginTop: "2rem",
  }}
>
  <button
    onClick={handleDownloadReport}
    style={{
      background: "linear-gradient(135deg,#00ff87,#7c3aed)",
      color: "#000",
      border: "none",
      padding: "12px 24px",
      borderRadius: "10px",
      fontWeight: "700",
      cursor: "pointer",
      fontSize: "1rem",
    }}
  >
    📄 Download Fitness Report
  </button>
</div>
      </div>
    </div>
  </div>
);

function InfoCard({ title, value }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        padding: "1rem",
      }}
    >
      <div
        style={{
          color: "#8892a4",
          fontSize: "0.85rem",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "1.1rem",
          fontWeight: "700",
          color: "#f0f4ff",
        }}
      >
        {value || "Not Available"}
      </div>
    </div>
  );
}

}

export default Profile;
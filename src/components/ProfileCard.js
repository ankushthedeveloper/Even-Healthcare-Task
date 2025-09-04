import React from "react";

const ProfileCard = ({ profile }) => {
  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "20%",
          padding: "20px",
          borderRadius: "20px",
          alignItems: "center",
        }}
      >
        <img
          src={profile.image}
          width="200px"
          height="200px"
          alt="profile"
          style={{ borderRadius: "50%", marginBottom: "-40px" }}
        />
        <div
          style={{
            background: "white",
            padding: "20px",
            width: "150px",
            textAlign: "start",
            borderRadius: "10px",
            height: "400px",
          }}
        >
          <h1>{profile.name}</h1>
          <p>{profile.species}</p>
          <p>{profile.gender}</p>
          <p>{profile.origin.name}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;

import { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/profile", {
          withCredentials: true,
        });
        setUser(response.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);
  
  const fetchSecureData = async() => {
      try {
        const response = await axios.get("http://localhost:3000/secure-data", {
          withCredentials: true,
        });
        setMessage(response.data.message);
      } catch (error) {
        setMessage("Login to get the data")
      }
    };



  if (loading) return (
    <div >
      {/* name */}
      <div style={{ width: 200, height: 30, backgroundColor: "#646cff", margin: "0 auto 16px"}} />

      {/* email */}
      <div style={{ width: 260, height: 30, backgroundColor: "#646cff", margin: "0 auto 16px"}} />

      {/*img */}
      <div style={{ width: 80, height: 80, backgroundColor: "#646cff", borderRadius: "50%",margin: "0 auto"  }} />
    </div>

  )
  
  if (!user) return <p>Not logged in.</p>;
  return (
    <div>
      <h2>Hello {user.given_name || user.name}</h2>
      <h2>{user.email}</h2>

      {user.picture && (
        <img
          src={user.picture}
          alt={user.name}
          style={{ width: 80, borderRadius: "50%" }}
        />
      )}
       <div>
        <button onClick={ fetchSecureData}>Fetch secure data</button><p>{message}</p>
      </div>
      <div>
        <button onClick={() => { window.location.href = "http://localhost:3000/logout";}}>Logout</button>
      </div>
     
    </div>
  );
};

export default Profile;

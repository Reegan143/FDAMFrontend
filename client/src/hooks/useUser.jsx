import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../components/utils/axiosInstance';
import { useLoader } from '../components/context/LoaderContext';

export function useUser(token) {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [sessionExpired, setSessionExpired] = useState(false);
  const { loadStart, loadStop } = useLoader();

  useEffect(() => {
    if (!token) {
      setSessionExpired(true);
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      loadStart();
      try {
        const res = await API.user.get("/user/me");
        if (res.data) {
          setUserName(res.data.userName);
        } else {
          setSessionExpired(true);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        if (
          error.response?.status === 401 &&
          error.response?.data?.message === "Token Expired"
        ) {
          setSessionExpired(true);
          navigate('/login'); // Optionally redirect upon token expiration
        }
      } finally {
        loadStop();
      }
    };

    fetchUserData();
  }, [token, navigate, loadStart, loadStop]);

  const handleSessionExpired = () => {
    setSessionExpired(false);
    navigate("/login");
  };

  return { userName, sessionExpired, handleSessionExpired };
}

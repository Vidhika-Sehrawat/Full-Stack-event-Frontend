import {useContext, useEffect} from "react";
import {AuthContext} from "../auth.context";
import {login, register, logout, getMe} from "../services/auth.api";


export const useAuth = () => {

const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context


   const handleLogin = async ({ email, password }) => {
    setLoading(true)

    try {
        const data = await login({ email, password })

        setUser(data.user)

        return data   
    } catch (err) {
        console.log(err)
        return null
    } finally {
        setLoading(false)
    }
}

    // File: src/hooks/useAuth.js

const handleRegister = async ({ username, email, password }) => {
    setLoading(true);
    try {
        const data = await register({ username, email, password });
        setUser(data.user);
        return { success: true }; // Success signal bhejo
    } catch (err) {
        // Error ko pakdo aur message extract karo
        const errorMessage = err.response?.data?.message || "Registration failed!";
        alert(errorMessage); // Yahan alert dikha do
        return { success: false, message: errorMessage }; // Error signal bhejo
    } finally {
        setLoading(false);
    }
}

    const handleLogout = async () => {
        setLoading(true)

    try{
   const data = await logout()
    setUser(null)
    }catch(err){

    }finally{
    setLoading(false)
    }
}

useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMe();

        if (data?.user) {
          setUser(data.user);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getAndSetUser();
  }, []);

    return {
        user, loading, handleLogin, handleRegister, handleLogout
    }
}
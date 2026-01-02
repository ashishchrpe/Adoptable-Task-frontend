 

import axios from "axios";

const API = axios.create({
  baseURL: "https://adoptable.onrender.com/api/auth",
  headers: {
    "Content-Type": "application/json",
  },
});

export const registerUser = ({ email, password }) =>
  API.post("/register", {
    loginID: email,
    loginPwd: password,
  });

export const loginUser = ({ email, password }) =>
  API.post("/login", {
    loginID: email,
    customerPass: password,
  });


import axios from "axios";
import { envs } from "./envs";


export const backendApi = axios.create({
  baseURL: envs.backendApiUrl,
});
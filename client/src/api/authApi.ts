import axios from "axios";


const API_URL = "http://localhost:5152/api/auth";


export interface RegisterRequest {
    email: string;
    password: string;
}


export interface LoginRequest {
    email: string;
    password: string;
}


export interface AuthResponse {
    token: string;
}


export async function register(
    data: RegisterRequest
): Promise<void> {

    await axios.post(
        `${API_URL}/register`,
        data
    );

}


export async function login(
    data: LoginRequest
): Promise<AuthResponse> {

    const response =
        await axios.post<AuthResponse>(
            `${API_URL}/login`,
            data
        );

    return response.data;

}
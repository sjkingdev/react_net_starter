import client from "./client";
import type { BlogPost } from "../types/BlogPost";


const API_URL = "/blogposts";


export const getPosts = async (): Promise<BlogPost[]> => {

    const response =
        await client.get(API_URL);

    return response.data;
};



export const createPost = async (
    post: Omit<BlogPost, "id" | "createdAt" | "updatedAt">
) => {

    const response =
        await client.post(
            API_URL,
            post
        );

    return response.data;
};



export const updatePost = async (
    id:number,
    post:Partial<BlogPost>
) => {

    const response =
        await client.put(
            `${API_URL}/${id}`,
            post
        );

    return response.data;
};



export const deletePost = async (
    id:number
) => {

    await client.delete(
        `${API_URL}/${id}`
    );

};
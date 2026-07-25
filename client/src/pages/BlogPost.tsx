import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import client from "../api/client";
import type { BlogPost } from "../types/BlogPost";


export default function BlogPost(){

    const { id } = useParams();


    const [post,setPost] =
        useState<BlogPost | null>(null);



    useEffect(()=>{

        client
            .get(`/blogposts/${id}`)
            .then(response =>
                setPost(response.data)
            );

    },[id]);



    if(!post)
        return <p>Loading...</p>;



    return (

        <article>

            <h1>
                {post.title}
            </h1>


            <p>
                {post.content}
            </p>


            <small>
                By {post.author}
            </small>


        </article>

    );
}
import { useEffect, useState } from "react";

import {
    getPosts,
    deletePost
} from "../../api/blogApi";

import type { BlogPost } from "../../types/BlogPost";

import BlogForm from "../../components/BlogForm";
import EditBlogForm from "../../components/EditBlogForm";
import "../../styles/Admin.css"


export default function Admin(){

const [posts,setPosts] =
    useState<BlogPost[]>([]);


const [editingPost,setEditingPost] =
    useState<BlogPost|null>(null);



const loadPosts = async()=>{

    const data = await getPosts();

    setPosts(data);
};



useEffect(()=>{

    loadPosts();

},[]);



const handleDelete = async(id:number)=>{

    if(!confirm("Delete this post?"))
        return;


    await deletePost(id);

    loadPosts();
};



return (

<div className="admin-layout">


    <section className="admin-editor">

        <h1>
            Admin Dashboard
        </h1>


        <BlogForm
            onCreated={loadPosts}
        />


    </section>



    <aside className="admin-sidebar">

        <h2>
            Posts
        </h2>


        {
            posts.map(post => (

                <article
                    key={post.id}
                    className="admin-post"
                >

                    {
                    editingPost?.id === post.id

                    ?

                    <EditBlogForm
                        post={post}
                        onUpdated={()=>{
                            setEditingPost(null);
                            loadPosts();
                        }}
                        onCancel={()=>
                            setEditingPost(null)
                        }
                    />

                    :

                    <>

                    <h3>
                        {post.title}
                    </h3>


                    <p>
                        {post.author}
                    </p>


                    <button
                    onClick={() =>
                        setEditingPost(post)
                    }
                    >
                        Edit
                    </button>


                    <button
                    onClick={() =>
                        handleDelete(post.id)
                    }
                    >
                        Delete
                    </button>


                    </>

                    }

                </article>

            ))
        }


    </aside>


</div>

);

}
import { useState } from "react";
import { createPost } from "../api/blogApi";
import "../styles/BlogForm.css"

interface Props {
    onCreated: () => void;
}

function BlogForm({ onCreated }: Props) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [author, setAuthor] = useState("");

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();

    //     await createPost({
    //         title,
    //         content,
    //         author
    //     });

    //     setTitle("");
    //     setContent("");
    //     setAuthor("");

    //     onCreated();
    // };
const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    try {

        const response = await createPost({
            title,
            content,
            author
        });


        console.log(
            "POST CREATED:",
            response
        );


        setTitle("");
        setContent("");
        setAuthor("");

        onCreated();

    }
    catch(error:any){

        console.error(
            "CREATE POST FAILED:",
            error.response?.data || error.message
        );

        console.error(
            "STATUS:",
            error.response?.status
        );

    }

};

    return (
        <form onSubmit={handleSubmit}>

            <h2>Create Post</h2>

            <div>
                <label>
                    Title
                </label>

                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>


            <div>
                <label>
                    Content
                </label>

              <textarea
                    className="blog-editor"
                    value={content}
                    onChange={(e)=>setContent(e.target.value)}
                />
            </div>


            <div>
                <label>
                    Author
                </label>

                <input
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
            </div>


            <button type="submit">
                Create Post
            </button>

        </form>
    );
}

export default BlogForm;
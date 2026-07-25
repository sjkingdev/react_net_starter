import { useState } from "react";
import { updatePost } from "../api/blogApi";
import type { BlogPost } from "../types/BlogPost";


interface Props {
    post: BlogPost;
    onUpdated: () => void;
    onCancel: () => void;
}


function EditBlogForm({
    post,
    onUpdated,
    onCancel
}: Props) {

    const [title, setTitle] = useState(post.title);
    const [content, setContent] = useState(post.content);
    const [author, setAuthor] = useState(post.author);


    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        await updatePost(post.id, {
            title,
            content,
            author
        });

        onUpdated();
    };


    return (
        <form onSubmit={handleSubmit}>

            <h3>Edit Post</h3>

            <input
                value={title}
                onChange={
                    e => setTitle(e.target.value)
                }
            />


            <textarea
                value={content}
                onChange={
                    e => setContent(e.target.value)
                }
            />


            <input
                value={author}
                onChange={
                    e => setAuthor(e.target.value)
                }
            />


            <button type="submit">
                Save
            </button>


            <button
                type="button"
                onClick={onCancel}
            >
                Cancel
            </button>

        </form>
    );
}

export default EditBlogForm;
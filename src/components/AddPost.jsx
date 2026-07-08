import { useState } from "react";
import { useAddPostsMutation } from "../redux/services/posts";

function AddPost(){
    const [title, setTitle] = useState();
    const [content, setContent] = useState();

    const [addPost] = useAddPostsMutation();

    const handleSubmit = async() =>{
        await addPost({title, content});
        setTitle('');
        setContent('');
    }

    return (
        <div>
            <input 
                type="text"
                placeholder="Add title"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
            />
            <input 
                type="text"
                placeholder="Add content"
                onChange={(e) => setContent(e.target.value)}
                value={content}
            />
            <button onClick={handleSubmit}>Add Post</button>
        </div>
    )
}
export default AddPost;
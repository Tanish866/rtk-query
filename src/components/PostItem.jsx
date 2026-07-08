import { useDeletePostsMutation } from "../redux/services/posts";

const PostItem = ({post}) =>{

    const [deletePost] = useDeletePostsMutation();

    return (
        <div>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <button onClick={() => deletePost(post.id)}>Delete Post</button>
        </div>
    )
}
export default PostItem;
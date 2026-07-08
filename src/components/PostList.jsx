import { useGetPostsQuery } from "../redux/services/posts"
import PostItem from "./PostItem";

function PostList(){
    const { data: posts, error, isLoading } = useGetPostsQuery();

    if(isLoading){
        return <>Loading...</>
    }
    if(error){
        return <>Error post loading</>
    }
    return (
        <>
            {posts.map(post => {
                return <PostItem key={post.id} post={post}/>
            })}
        </>
    )
}
export default PostList;
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postApi = createApi({
    reducerPath: 'postApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
    endpoints: (builder) => {
        return {
            getPosts: builder.query({
                query: () => {
                    return {
                        method: 'GET',
                        url: '/posts',
                    }
                }
            }),
            addPosts: builder.mutation({
                query: (newPost) => {
                    return {
                        method: 'POST',
                        url: '/posts',
                        body: newPost
                    }
                }
            }),
            deletePosts: builder.mutation({
                query: (id) => {
                    return {
                        method: 'DELETE',
                        url: `/posts/${id}`,
                    }
                }
            })
        }
    }
});

export const { useGetPostsQuery, useAddPostsMutation, useDeletePostsMutation } = postApi;
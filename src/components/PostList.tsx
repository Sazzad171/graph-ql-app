import React from 'react'
import { useGetPostsQuery } from '../graphql/types.generated'

const PostList = () => {
  const {data, loading} = useGetPostsQuery();

  if (loading) return <p>Loading</p>

  return (
    <div>
      <h2>Post List</h2>
      {data?.posts?.data?.slice(0, 5)?.map((postItem: any, index: number) => 
        <div key={index} style={{borderBottom: "1px solid #ddd"}}>
          <strong>{postItem?.title}</strong>
          <p>{postItem?.body}</p>
        </div>
      )}
    </div>
  )
}

export default PostList

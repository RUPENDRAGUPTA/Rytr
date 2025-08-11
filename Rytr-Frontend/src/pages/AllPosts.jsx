import React, { useState, useEffect } from "react";
import { Container, PostCard } from "../components";
import contentService from "../services/contentService";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../store/loaderSlice";

function AllPosts() {
  const dispatch = useDispatch()
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    dispatch(showLoader());
    contentService.getPosts([]).then((posts) => {
      if (posts?.data?.data) {
        setPosts(posts?.data?.data);
        dispatch(hideLoader());
      }
      dispatch(hideLoader());
    });
  }, []);

  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts?.map((post) => (
            <div key={post?._id} className="p-2 w-1/4">
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;

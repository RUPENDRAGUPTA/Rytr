import React, { useEffect, useState } from "react";
import contentService from "../services/contentService";
import { Container, PostCard } from "../components";
import { useDispatch, useSelector } from "react-redux";
import { showLoader, hideLoader } from "../store/loaderSlice";

function Home() {
  const dispatch = useDispatch();
  const authStatus = useSelector((state) => state.auth.status);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (authStatus) {
      dispatch(showLoader());
      contentService.getPosts().then((posts) => {
        if (posts?.data?.data) {
          setPosts(posts.data.data);
        }
        dispatch(hideLoader());
      });
    } else {
      setPosts([]);
    }
  }, [authStatus]);

  if (!authStatus) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <h1 className="text-2xl font-bold hover:text-gray-500">
                Login to read posts
              </h1>
            </div>
          </div>
        </Container>
      </div>
    );
  } else if (authStatus && posts.length === 0) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <h1 className="text-2xl font-bold hover:text-gray-500">
                You have not posted yet!
              </h1>
            </div>
          </div>
        </Container>
      </div>
    );
  } else {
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
}

export default Home;

import React, { useEffect, useState } from "react";
import { Container, PostForm } from "../components";
import contentService from "../services/contentService";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../store/loaderSlice";

function EditPost() {
  const dispatch = useDispatch();
  const [post, setPost] = useState(null);
  const {slug} = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(showLoader())
    if (slug) {
      contentService.getPost(slug).then((post) => {
        if (post?.data?.data) {
          setPost(post?.data?.data);
          dispatch(hideLoader())
        }
      });
    } else {
      dispatch(hideLoader())
      navigate("/");
    }
  }, [slug, navigate]);

  return post ? (
    <div className="py-8">
      <Container>
        <PostForm post={post} />
      </Container>
    </div>
  ) : null;
}

export default EditPost;

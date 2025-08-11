import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import contentService from "../services/contentService";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../store/loaderSlice";

export default function Post() {
  const dispatch = useDispatch();
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post?.userId === userData?._id : false;

  useEffect(() => {
    dispatch(showLoader());
    if (slug) {
      contentService.getPost(slug).then((post) => {
        if (post?.data?.data) {
          setPost(post?.data?.data);
          dispatch(hideLoader());
        } else {
          dispatch(hideLoader());
          navigate("/");
        }
      });
    } else {
      dispatch(hideLoader());
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    dispatch(showLoader());
    contentService.deletePost(post?._id).then((response) => {
      if (response?.data?.success) {
        dispatch(hideLoader());
        navigate("/");
      }
      dispatch(hideLoader());
    });
  };

  return post ? (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
          <img
            src={post?.featuredImage}
            alt={post?.title}
            className="rounded-xl w-3/5 h-80"
          />

          {isAuthor && (
            <div className="absolute right-6 top-6">
              <Link to={`/edit-post/${post?._id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>
        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold">{post?.title}</h1>
        </div>
        <div className="browser-css text-left leading-relaxed space-y-4 pl-20 pr-20">
          {parse(post?.content)}
        </div>
      </Container>
    </div>
  ) : null;
}

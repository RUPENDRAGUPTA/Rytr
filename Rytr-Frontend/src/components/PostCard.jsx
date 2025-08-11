import React from "react";
import contentService from "../services/contentService";
import { Link } from "react-router-dom";
function PostCard({ _id, title, featuredImage }) {
  return (
    <Link to={`/post/${_id}`}>
      <div className="w-full bg-white rounded-xl p-4">
        <div className="w-full justify-center mb-4">
          <img
            src={featuredImage}
            alt={title}
            className="rounded-xl"
          />
        </div>

        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;

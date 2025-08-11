import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import contentService from "../../services/contentService";
import { useNavigate } from "react-router-dom";
import { marked } from "marked";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../../store/loaderSlice";

export default function PostForm({ post }) {
  const dispatch = useDispatch();
  const { register, handleSubmit, watch, setValue, control} =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.title || "",
        content: post?.content || "",
        status: post?.status || "active",
        featuredImage: post?.featuredImage || "",
      },
    });

  const [prompt, setPrompt] = useState("");
  const navigate = useNavigate();

  const submit = async (data) => {
    dispatch(showLoader());
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("content", data.content);
    formData.append("status", data.status);
    formData.append("featuredImage", data.featuredImage[0]);

    let response = post
      ? await contentService.updatePost(post._id, formData)
      : await contentService.createPost(formData);
    if (response?.data?.data) {
      dispatch(hideLoader());
      navigate(`/post/${response?.data?.data?._id}`);
    }
  };

  const generateArticle = async () => {
    dispatch(showLoader());
    const response = await contentService.generateArticle({ prompt: prompt });
    const html = marked.parse(response?.data?.data);
    if (response?.data?.data && html) {
      setValue("content", html);
      dispatch(hideLoader());
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");
    return "";
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        {/* <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        /> */}
        <RTE
          label="Content :"
          name="content"
          control={control}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          name="featuredImage"
          className="mb-4"
          accept="image/png,image/jpg,image/jpeg,image/gif"
          {...register("featuredImage", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />

        <label className="block mb-1 font-medium text-sm text-gray-700">
          Custom Prompt for Article
        </label>
        <textarea
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          rows="5"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Write about the impact of climate change in 2025..."
        />

        <Button
          type="button"
          bgColor="bg-[#ff3500]"
          className="w-full mb-2"
          onClick={generateArticle}
        >
          Ryte for me
        </Button>

        <Button type="submit" bgColor="bg-[#ff3500]" className="w-full">
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

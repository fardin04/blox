import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import Input from "../Input";
import RTE from "../RTE";
import Select from "../Select";
import Button from "../Button";
import service from "../../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    getValues,
  } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.slug || "",
      content: post?.content || "",
      status: post?.status || true,
    },
  });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    try {
      if (!userData) {
        alert("You must be logged in to submit a post.");
        return;
      }

      if (post) {
        if (!post.$id) {
          alert('Error: Post ID is missing. Cannot update post.');
          return;
        }
        
        const file =
          data.image && data.image.length > 0
            ? await service.uploadFile(data.image[0])
            : null;

        if (file && post.featuredPhoto) {
          await service.deleteFile(post.featuredPhoto);
        }

        const dbPost = await service.updatePost(post.$id, {
          ...data,
          featuredPhoto: file ? file.$id : post.featuredPhoto,
        });

        if (dbPost) {
          navigate(`/post/${dbPost.slug}`);
        }
      } else {
        if (!data.image || data.image.length === 0) {
          alert("Please upload a featured image.");
          return;
        }

        const file = await service.uploadFile(data.image[0]);
        const fileId = file.$id;
        data.featuredPhoto = fileId;

        const dbPost = await service.createPost({
          ...data,
          userId: userData.$id,
        });

        if (dbPost) {
          navigate(`/post/${dbPost.slug}`);
        }
      }
    } catch {
      alert("An error occurred while submitting the post.");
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
    <form onSubmit={handleSubmit(submit, (errors) => console.log(errors))} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
          }}
        />
        <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && post.featuredPhoto && (
          <div className="w-full mb-4">
            <p className="text-sm text-gray-600 mb-2">Current Image:</p>
            <img
              src={service.getFileView(post.featuredPhoto)}
              alt={post.title}
              className="rounded-lg w-full h-auto max-w-full"
              style={{ maxHeight: '200px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = service.getFilePreview(post.featuredPhoto);
                e.target.onError = () => {
                  e.target.style.border = '2px solid red';
                  e.target.alt = 'Failed to load image';
                };
              }}
            />
          </div>
        )}
        <Select
          options={[
            { value: true, label: "Published" },
            { value: false, label: "Draft" },
          ]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

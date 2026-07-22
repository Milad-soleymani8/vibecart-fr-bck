"use client";
import Link from "next/link";
import { useActiveBlogImages } from "@/hooks/useBlogImages";

const BlogImages = () => {
  const { data: images, isPending } = useActiveBlogImages();

  if (isPending) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="aspect-square bg-neutral-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!images || images.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
      {images.map((img) => {
        const content = (
          <img
            src={img.image}
            alt={img.alt ?? "Blog"}
            className="w-full h-full object-fill"
          />
        );

        return img.link ? (
          <Link key={img.id} href={img.link}>
            {content}
          </Link>
        ) : (
          <div key={img.id}>{content}</div>
        );
      })}
    </div>
  );
};

export default BlogImages;

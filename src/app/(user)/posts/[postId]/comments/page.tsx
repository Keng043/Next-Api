import React from "react";
import Link from "next/link";

type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

async function fetchComments(postId: string | string[] | undefined) {
  if (!postId) return [] as Comment[];
  const id = Array.isArray(postId) ? postId[0] : postId;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("ไม่สามารถโหลดคอมเมนต์ได้");
  const data = await res.json();
  return data as Comment[];
}

export default async function PostComments({ params }: { params: { postId: string } }) {
  const { postId } = params;
  let comments: Comment[] = [];
  try {
    comments = await fetchComments(postId);
  } catch (err) {
    console.error(err);
    return (
      <div className="max-w-2xl mx-auto p-4">
        <div className="bg-white shadow p-8 border border-gray-100">
          <h1 className="text-2xl font-bold mb-4 text-blue-700">คอมเมนต์สำหรับโพสต์ {postId}</h1>
          <p className="text-red-600 font-medium mb-4">เกิดข้อผิดพลาดในการโหลดคอมเมนต์</p>
          <Link href="/posts">
            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 font-medium text-base transition-colors"
            >
              ย้อนกลับ
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-2 sm:px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 py-4">
      <div className="w-full max-w-none bg-white shadow p-4 sm:p-6 md:p-8 border border-gray-100 mx-auto">
        <h1 className="text-xl sm:text-2xl font-bold mb-4 text-blue-700">คอมเมนต์โพสต์ {postId}</h1>
        <Link href="/posts">
          <button
            type="button"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-medium text-base transition-colors mb-4"
          >
            กลับไปยังโพสต์
          </button>
        </Link>
        <pre className="bg-gray-100 p-3 sm:p-4 md:p-6 text-sm sm:text-base overflow-x-auto whitespace-pre mt-0 text-green-700">
          {JSON.stringify(comments, null, 2)}
        </pre>
      </div>
    </div>
  );
}
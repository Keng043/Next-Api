import axios from "axios";
import Link from "next/link";

type Post = { id: number; title: string };

export default async function PostsPage() {
  const res = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
  const posts = res.data;
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">Posts</h1>
      <div className="flex flex-col gap-5">
        {posts.map((p, index) => (
          <div
            key={p.id}
            className="bg-white shadow p-6 flex flex-col gap-3 border border-gray-100"
          >
            <div className="text-lg font-semibold text-green-700">
              {index + 1}. {p.title}
            </div>
            <div className="flex justify-end">
              <Link href={`/posts/${p.id}/comments`}>
                <button
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white  px-5 py-2 font-medium text-base transition-colors"
                >
                  รายละเอียด
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
import { getAllPosts } from "@/Actions";
import Post from "@/components/Post";
import { auth } from "auth";
import Link from "next/link";

export default async function Home() {
  const posts = await getAllPosts()
  const session = await auth()
  let userId = null
  if(session){
    userId = session.user.userId;
  }
  
  return (
    <main className="flex min-h-screen flex-col items-center p-4 my-10">
      <div className="text -[2rem] leading-10 font-semibold">
        <h1>NextGram</h1>
        {posts && posts.length>0 ? (
          <div className="mt-8">
            {posts.map(post=>(
            <Post post={post} currentUserId={userId}></Post>
            ))}
          </div>
        ) : (
          <p>Nenhum post publicado </p>
        )}
      </div>
    </main>
  );
}

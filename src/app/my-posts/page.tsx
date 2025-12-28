import { deletePost, getUserPosts } from "@/Actions";
import ButtonLink from "@/components/ButtonLink";
import { auth } from "auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import Button from "@/components/Button";


const MyPosts:React.FC = async () => {
  const session = await auth();
  let userId = null

  if(session){
   userId = session.user.userId
  }else{
    redirect("/")
  }

  const posts = await getUserPosts(userId);

  return (
    <div  className="mx-auto my-10 p-4">
      <h1 className="text-[2rem] leading-10 font-semibold text-center">Minhas Postagens</h1>
      {posts.length === 0 ?(<div className="text-center"> 
        <p className="mb-4 font-medium">Você ainda não tem postagens.</p>
        <div className="flex justtify-center">
          <ButtonLink text="Criar nova postaem" url="/post/new"></ButtonLink>
        </div>
       </div>) :  ( <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {posts.map((post) =>(
          <div key={post.id} className="border rounded p-4 shadow-sm">
            <Image
                src={post.imageUrl}
                alt={post.caption || "Post image"}
                className="w-[366px] h-[218px] object-cover mb-4 rounded"
                width={366}
                height={218}
              />
               {post.caption && (
                <p className="mb-2 text-sm font-medium">{post.caption}</p>
              )}
                  <form action={deletePost}>
                <input type="hidden" name="userId" value={userId} />
                <input type="hidden" name="postId" value={post.id} />
                <div className="flex justify-end">
                  <Button type="submit" text="Excluir" danger={true} />
                </div>
              </form>
          </div>
     ))}
      </div>  ) }

    </div>
  )
}

export default MyPosts

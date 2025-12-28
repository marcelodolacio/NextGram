import { auth, signIn, signOut } from "auth";
import Link from "next/link";
import { getUserByEmail } from "../Actions";
import Image from "next/image"
import Button from "./Button";
import ButtonLink from "./ButtonLink";
async function Navbar() {
  const session = await auth();

  const user = await getUserByEmail(session?.user.email)

  return (
    <div className="bg-gray-800 text-white px-10 py-5 flex justify-between items-center">
      <Link href="/" className="text-white hover:text-zinc-200 text-lg font-bold">
        NextGram
      </Link>
      <div>
        {user ? (
          <div className="flex gap-4 items-center">
            <p className="text-white font-medium">{user.name}</p>
            {user.image && (
              <Image src={user.image} alt={`Perfil de ${user.name}`} className="w-10 h-10 rounded-full" width={40} height={40}/>
            )}
            <Link href={'/profile'} className="text-white font-medium hover:text-zinc-200">Perfil</Link>
            <Link href={'/posts/new'} className="text-white font-medium hover:text-zinc-200">Criar Postagem</Link>
            <Link href={'/my-posts'} className="text-white font-medium hover:text-zinc-200">Minhas Postagens</Link>
            <form
              action={async () => {
                "use server";
                await signOut();
              }}
            >
              {/* <button
                type="submit"
                className="bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded"
              >
                Sair
              </button> */}
              <Button text="sair" danger = {true} type="submit">

              </Button>
            </form>
          </div>
        ) : (
       
         <ButtonLink text="Entrar" url= "/signin">

         </ButtonLink>
        
        )}
      </div>
    </div>
  );
}

export default Navbar;

"use client"

import { useFormState } from "react-dom"
import FlashMessage from "./FlashMessage"
import { createPost } from "@/Actions";
import ImagePreview from "./ImagePreview";
import Label from "./Label";
import Button from "./Button";

const CreatePostForm:React.FC= () => {
        const [ formState, formAction] = useFormState(createPost,{
            message:"",
            type:"success"
        });
  return (
      <div>
      {formState.message && <FlashMessage message={formState.message} type = {formState.type}></FlashMessage>}
      <form className="flex flex-col gap-4" action={formAction} encType="multipart/form-data">
         <ImagePreview></ImagePreview>
        <div>
            <Label htmlFor="caption" text="Conteúdo do post"></Label>
            <textarea  id="caption" name="caption" placeholder="Digite algo..." className=" h-32 p-2 border border-zinc-300 rounded w-full text-sm placeholder:text-zinc-500 focus:ring-0 focus:outline-none"></textarea>
        </div>
        <div className="flex justify-end">
            <Button type="submit" text="Criar Post"/>
        </div>
      </form>
    </div>
  )
}

export default CreatePostForm

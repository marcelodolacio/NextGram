"use client";
import { updateUserProfile } from "@/Actions";
import { useFormState } from "react-dom";
import { User } from "types/User";
import Label from "./Label";
import Button from "./Button";
import ImagePreview from "./ImagePreview";
import FlashMessage from "./FlashMessage";


type ProfileFormProps = {
    user:User;
}

const ProfileForm : React.FC<ProfileFormProps> = ({user}) => {
    const [ formState, formAction] = useFormState(updateUserProfile,{
        message:"",
        type:"success"
    });
  return (
    <div>
      {formState.message && <FlashMessage message={formState.message} type = {formState.type}></FlashMessage>}
      <form className="flex flex-col gap-4" action={formAction} encType="multipart/form-data">
        <input type="hidden" name="id" value={user.id}></input>
        <div>
            <Label htmlFor="name" text="Nome"></Label>
            <input type="text" id="name" name="name" placeholder="Digite seu Nome" defaultValue={user.name || ""} className="p-2 border border-zinc-300 rounded w-full text-sm placeholder:text-zinc-500 focus:ring-0 focus:outline-none"></input>
        </div>
         <ImagePreview></ImagePreview>
        <div className="flex justify-end">
            <Button type="submit" text="Salvar"/>
        </div>
      </form>
    </div>
  )
}

export default ProfileForm

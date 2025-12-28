"use client"
import { useState } from "react";
import Label from "./Label";
import Image from "next/image";

const ImagePreview = () => {
    const [imagePreview, setImagePreciew] = useState<string | null>(null)
    const [selectedImage, setSelectedImage] = useState<File | null>(null)
    const handleImageChange = ( event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]

        if(file){
            const reader = new FileReader();

            reader.onloadend = () =>{
                setImagePreciew(reader.result as string)
                setSelectedImage(file)
            }

            reader.readAsDataURL(file)
        }
    }
  return (
    <div>
      {imagePreview &&(
         <div className="flex justify-center mb-4">
          <Image src = {imagePreview} alt="Pre-visualizacao" className="w-[494px] h-[494px] object-cover " width={494} height={494}></Image>
         </div>
      )}
      <Label text = "Selecione uma imagem" htmlFor="image"></Label>
      <input type="file" id="image" name="image" accept="image/*" onChange={handleImageChange} className="p-2 border border-zinc-300 rounded w-full text-sm placeholder:text-zinc-500 focus:ring-0 focus:outline-none"></input>
      {selectedImage &&(
        <input type="hidden" name="imageFile" value={selectedImage.name}></input>
      )}
    </div>
  )
}

export default ImagePreview

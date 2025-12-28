"use client"

import { LikePost } from "@/Actions"
import { redirect } from "next/dist/server/api-utils";
import React, { useState } from "react";
import { BsFillHeartFill,BsHeart, BsHeartFill } from "react-icons/bs"

interface LikeButttonProps{
    postId:string;
    initialLikesCount:number;
    isLiked:Boolean;
    currentUserId?:string

}
const LikeButton:React.FC<LikeButttonProps> = ({postId,initialLikesCount,isLiked,currentUserId}) => {
    const [likesCount,setLikesCount] = useState(initialLikesCount);
    const [liked, setLiked] = useState(isLiked);

    const hangleLike = async () => {
      if(!currentUserId){
        window.location.href = "/singin"
        return;
      }
      await LikePost(postId,currentUserId)

      setLiked(!liked);
      setLikesCount(liked ? likesCount -1 : likesCount+1)
    }
  return (
    <div className="flex items-center">
      <button  onClick={hangleLike} className="mr-2">{liked? (<BsHeartFill className="w-6 h-6 text-red-500"/>): (<BsHeart className="w-6 h-6 text-gray-500"/>)}</button>
      <span>{likesCount}</span>
    </div>
  )
}

export default LikeButton

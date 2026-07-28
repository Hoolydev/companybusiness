"use client";
import {useEffect} from "react";

export default function ContentProtection(){
 useEffect(()=>{
  const stop=(event:Event)=>event.preventDefault();
  const key=(event:KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&["c","s","u","p"].includes(event.key.toLowerCase()))event.preventDefault()};
  const drag=(event:DragEvent)=>{if((event.target as HTMLElement)?.tagName==="IMG")event.preventDefault()};
  document.addEventListener("contextmenu",stop);
  document.addEventListener("copy",stop);
  document.addEventListener("dragstart",drag);
  document.addEventListener("keydown",key);
  document.querySelectorAll("img").forEach(img=>img.setAttribute("draggable","false"));
  return()=>{document.removeEventListener("contextmenu",stop);document.removeEventListener("copy",stop);document.removeEventListener("dragstart",drag);document.removeEventListener("keydown",key)};
 },[]);
 return null;
}

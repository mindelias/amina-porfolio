import { redirect } from "next/navigation";

export default function Home() {
   
  const accessToken =  ""; //get access token from cookie or local storage

  if (accessToken) {
    redirect("/dashboard"); // dashboard home
  }

  redirect("/login");
}

 


 
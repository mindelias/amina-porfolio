import { redirect } from "next/navigation";

export default function Home() {
   
  const accessToken =  "accessToken"

  if (accessToken) {
    redirect("/dashboard"); // dashboard home
  }

  redirect("/auth/login");
}

 


 
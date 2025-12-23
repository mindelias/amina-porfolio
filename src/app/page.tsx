import { ROUTE_PATHS } from "@/lib/constants";
import { redirect } from "next/navigation";

export default function Home() {
   
  const accessToken =  ""; //get access token from cookie or local storage

  if (accessToken) {
    redirect(ROUTE_PATHS.APP.DASHBOARD); // dashboard home
  }

  redirect(ROUTE_PATHS.AUTH.LOGIN);
}

 



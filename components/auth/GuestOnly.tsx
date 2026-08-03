import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { ReactNode, useEffect } from "react";
import ThemedLoader from "../ThemedLoader";

export default function GuestOnly({ children }: { children: ReactNode }) {
  const { user, authChecked } = useUser();
  const router = useRouter();
  useEffect(() => {
    if (authChecked && user !== null) router.replace("/Profile");
  }, [user, authChecked]);
  if(!authChecked || user){
    return <ThemedLoader/>;
  }
  return children ;
}

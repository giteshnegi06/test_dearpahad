import { useAppSelector } from "@/store/hooks";

/** Who is logged in. `user` is null while that is not known yet, and for visitors. */
export function useSession() {
  const { status, user } = useAppSelector(({ session }) => session);
  return {
    status,
    user,
    /** Logged in, and the name is known. */
    isMember: status === "member" && Boolean(user?.name),
  };
}

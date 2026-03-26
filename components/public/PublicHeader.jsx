import { getSession } from "@/lib/auth";
import PublicHeaderClient from "@/components/public/PublicHeaderClient";

export default async function PublicHeader({ showAuthModals = false }) {
  const session = await getSession();

  return <PublicHeaderClient session={session} showAuthModals={showAuthModals} />;
}

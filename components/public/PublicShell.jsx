import PublicFooter from "@/components/public/PublicFooter";
import PublicHeader from "@/components/public/PublicHeader";
import ThemeRuntime from "@/components/public/ThemeRuntime";

export default function PublicShell({ children, showAuthModals = false, showLoader = false }) {
  return (
    <>
      <PublicHeader showAuthModals={showAuthModals} />
      {children}
      <PublicFooter />
      <ThemeRuntime showLoader={showLoader} />
    </>
  );
}

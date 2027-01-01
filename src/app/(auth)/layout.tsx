import Logo from "@/components/layout/Logo";
import AuthPicture from "./_components/AuthPicture";

// Log in and sign up. Computer: the picture on the left, the form on the right.
// Phone and tablet: a strip of the picture on top, then the form.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 lg:grid lg:grid-cols-[773fr_667fr]">
      <AuthPicture />
      <div className="px-5 pt-8 pb-16 sm:px-6 lg:px-10 lg:pt-12 xl:px-[69px]">
        <div className="mx-auto max-w-[400px] lg:mx-0 lg:max-w-none">
          <Logo />
        </div>
        <main className="mx-auto mt-8 max-w-[400px] lg:mt-12 xl:mr-auto xl:ml-[65px]">{children}</main>
      </div>
    </div>
  );
}

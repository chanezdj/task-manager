import DjezzyLogo from "@/components/ui/DjezzyLogo";
import AuthImage from "@/components/ui/AuthImage";
import Link from "next/link";

type AuthFormProps = {
  children: React.ReactNode;
  formType: "login" | "register";
};

export default function AuthForm({ children, formType }: AuthFormProps) {
  return (
    <main className="h-screen flex items-center justify-center bg-gray-100">
      <div className="flex w-[850px] max-w-full border border-gray-300 shadow-lg rounded-lg overflow-hidden bg-white min-h-[650px]">
        
        {/* Section Image */}
        <div className="w-1/2 flex items-center justify-center bg-gray-50">
          <AuthImage />
        </div>

        {/* Section Formulaire */}
        <div className="w-1/2 p-8 flex flex-col h-[650px] relative">
          
          {/* ✅ Logo aligné à gauche */}
          <DjezzyLogo />

          {/* ✅ Titre et sous-titre alignés à gauche */}
          <div className="mt-8">
            {formType === "login" ? (
              <>
                <h2 className="text-2xl font-bold mb-2">Sign In</h2>
                <p className="text-gray-500 text-sm">Access your account</p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2">Sign Up</h2>
                <p className="text-gray-500 text-sm">Create an account</p>
              </>
            )}
          </div>

          {/* ✅ Contenu du formulaire bien aligné */}
          <div className="flex-grow">{children}</div>

          {/* ✅ Lien vers l'autre page aligné à gauche */}
          <div className="text-sm text-gray-600 text-left mt-auto">
            {formType === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <Link href="/register" className="text-red-500 hover:underline">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link href="/login" className="text-red-500 hover:underline">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

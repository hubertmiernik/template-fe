import RegisterForm from "./components/RegisterForm";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const RegisterPage = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;

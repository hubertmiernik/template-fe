import LoginForm from "./components/LoginForm";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const LoginPage = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <LoginForm />
    </div>
  );
};

export default LoginPage;

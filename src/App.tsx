import { Toaster } from "@/components/ui/sonner";
import AppRouter from "@/components/router/AppRouter";

function App() {
  return (
    <>
      <Toaster richColors position={"top-center"} />
      <AppRouter />
    </>
  );
}

export default App;

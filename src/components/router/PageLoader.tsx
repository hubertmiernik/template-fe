import { motion } from "motion/react";

const PageLoader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <motion.div
        className="h-12 w-12 rounded-full border-4 border-border border-t-primary"
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default PageLoader;

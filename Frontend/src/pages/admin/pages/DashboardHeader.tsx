import { motion } from "framer-motion";

export const DashboardHeader = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col gap-2"
  >
    <h1 className="text-3xl font-bold tracking-tight text-foreground">
      Admin Dashboard
    </h1>
    <p className="text-muted-foreground">
      Welcome back! Here's what's happening with your platform.
    </p>
  </motion.div>
);
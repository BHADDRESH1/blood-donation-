import { motion } from "framer-motion";
import { Phone, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SOSButtonProps {
  onPress?: () => void;
}

export function SOSButton({ onPress }: SOSButtonProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute h-32 w-32 rounded-full bg-gradient-emergency opacity-30"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute h-32 w-32 rounded-full bg-gradient-emergency opacity-20"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.2, 0, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
        <motion.div
          className="absolute h-32 w-32 rounded-full bg-gradient-emergency opacity-10"
          animate={{
            scale: [1, 2.2, 1],
            opacity: [0.1, 0, 0.1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Main button */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="emergency"
          size="icon-lg"
          className="relative z-10 h-32 w-32 rounded-full text-2xl shadow-glow"
          onClick={onPress}
        >
          <div className="flex flex-col items-center gap-1">
            <AlertTriangle className="h-10 w-10" />
            <span className="text-sm font-bold">SOS</span>
          </div>
        </Button>
      </motion.div>
    </div>
  );
}

export function SOSButtonCompact({ onPress }: SOSButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative"
    >
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-emergency"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <Button
        variant="emergency"
        size="lg"
        className="relative z-10 gap-2"
        onClick={onPress}
      >
        <Phone className="h-5 w-5" />
        Emergency SOS
      </Button>
    </motion.div>
  );
}

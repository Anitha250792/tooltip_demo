import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Tooltip({ children, text, position = "top" }) {
  const [visible, setVisible] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      tabIndex={0}
    >
      {children}

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            className={`absolute px-3 py-1 text-sm text-white bg-gray-900 rounded-lg shadow-lg whitespace-nowrap ${positionClasses[position]}`}
          >
            {text}
            <div
              className="absolute w-2 h-2 bg-gray-900 rotate-45"
              style={{
                ...(position === "top" && {
                  bottom: "-4px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                }),
                ...(position === "bottom" && {
                  top: "-4px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                }),
                ...(position === "left" && {
                  right: "-4px",
                  top: "50%",
                  transform: "translateY(-50%) rotate(45deg)",
                }),
                ...(position === "right" && {
                  left: "-4px",
                  top: "50%",
                  transform: "translateY(-50%) rotate(45deg)",
                }),
              }}
            ></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

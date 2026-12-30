import { motion } from "motion/react";
import { IconText } from "../../../sysbase/common/components/IconText";

export function Desktop() {
  const files = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    icon: "http://192.168.1.11/word.svg",
    text: `用户文件${String(i + 1).padStart(2, "0")}.doc`,
  }));

  return (
    <>
      <div style={{ width: "100vw", height: "100vh" }}>
        <motion.div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignContent: "flex-start",
            flexWrap: "wrap",
            gap: 10,
            // backgroundImage: "url('http://192.168.1.11/bg.jpg')",
            // backgroundSize: "cover",
            backgroundColor: "black",
            padding: "5px",
            boxSizing: "border-box",
          }}
          layout
        >
          {files.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                // layout: { duration: 0.3, ease: "easeOut" },
                type: "spring",
                damping: 20,
                stiffness: 300,
              }}
            >
              <IconText icon={item.icon} text={item.text} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
}

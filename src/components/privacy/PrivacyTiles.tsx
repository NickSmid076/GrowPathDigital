"use client";

import { motion } from "framer-motion";
import { Eye, Lock, Sliders } from "lucide-react";

const tiles = [
  {
    icon: Eye,
    title: "Transparency First",
    description: "Plain language, no hidden tracking."
  },
  {
    icon: Lock,
    title: "Secure by Design",
    description: "Encryption + access controls + regional hosting."
  },
  {
    icon: Sliders,
    title: "You're in Control",
    description: "Download / delete / revoke your data anytime."
  }
];

export default function PrivacyTiles() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mb-16">
      {tiles.map((tile, i) => (
        <motion.div
          key={tile.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl p-8"
        >
          <div className="w-12 h-12 bg-[#00E0C6]/10 rounded-xl flex items-center justify-center mb-4">
            <tile.icon className="text-[#00E0C6]" size={24} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{tile.title}</h3>
          <p className="text-white/70">{tile.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

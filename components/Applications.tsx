"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { Home, Coffee, Building2, Factory, TreePine, Sparkles } from "lucide-react";

const applications = [
  {
    id: "residential",
    icon: Home,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/yasam.jpg",
  },
  {
    id: "cafe",
    icon: Coffee,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/cafe.png",
  },
  {
    id: "office",
    icon: Building2,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/plaza.png",
  },
  {
    id: "industrial",
    icon: Factory,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/uretim.png",
  },
  {
    id: "outdoor",
    icon: TreePine,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/dis-mekan.png",
  },
  {
    id: "custom",
    icon: Sparkles,
    gradient: "from-stone-950 to-stone-800",
    image: "/images/applications/ozel.png",
  },
];

export default function Applications() {
  const t = useTranslations("applications");

  return (
    <section id="applications" className="py-section md:py-section-lg bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-dark-950">
            {t("title")}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => {
            const Icon = app.icon;
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer card-hover"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={app.image}
                    alt={t(app.id)}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-50 group-hover:opacity-60 transition-opacity duration-300`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-dark-900/35 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-white">
                  <div className="w-20 h-20 mb-6 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/30">
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-center drop-shadow-lg">
                    {t(app.id)}
                  </h3>
                  <p className="text-center text-white/90 text-sm drop-shadow-md">
                    {t("tagline")}
                  </p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin } from "lucide-react";
import { teamMembers } from "@/data/portfolio";
import dev1 from "@/assets/dev1.jpeg";
import dev2 from "@/assets/dev2.jpeg";
import dev3 from "@/assets/dev3.jpeg";

const avatarMap: Record<string, string> = { dev1, dev2, dev3 };

const TeamSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold font-heading text-center mb-20"
        >
          Meet The <span className="gradient-text">Team</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
              className="glass rounded-2xl p-8 text-center hover-glow group"
            >
              <div className="relative w-28 h-28 mx-auto mb-6">
                <img
                  src={avatarMap[m.avatar]}
                  alt={m.name}
                  loading="lazy"
                  width={112}
                  height={112}
                  className="w-28 h-28 rounded-full object-cover border-2 border-primary/30 group-hover:border-primary/60 transition-colors"
                />
                <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-1">{m.name}</h3>
              <p className="text-accent text-sm mb-4">{m.role}</p>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{m.bio}</p>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {m.skills.map((s) => (
                  <span key={s} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                <a href={m.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github size={20} />
                </a>
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

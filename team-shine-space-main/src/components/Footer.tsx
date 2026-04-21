import { Github, Linkedin, Heart } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} TriForce Dev. Built with <Heart size={14} className="inline text-primary" /> by Ashritha, Jahnavi & Ruchitha.
      </p>
      <div className="flex gap-5">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
          <Github size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
          <Linkedin size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

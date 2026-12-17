import logo from "@/assets/almacen-39-light.svg";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <img src={logo} alt="" width={180} height={70} />
        <p className="text-muted-foreground text-sm">
          {t.footer.copyright(new Date().getFullYear())}
        </p>
      </div>
    </footer>
  );
};

export default Footer;

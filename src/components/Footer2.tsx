const Footer = () => {
  return (
    <footer className="bg-primary py-10">
      <div className="container-wide px-4">
        <p className="text-primary-foreground/70 text-sm text-center">
          Developed by{" "}
          <a
            href="https://hjemmesidehuset.no/"
            target="_blank"
            className="font-bold"
          >
            Hjemmesidehuset{" "}
          </a>{" "}
          |{" "}
          <a
            href="https://www.fremi.no/personvern"
            target="_blank"
            className="font-bold"
          >
            Privacy Policy
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

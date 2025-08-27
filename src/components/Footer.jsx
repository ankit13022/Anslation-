function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-gray-900/80 backdrop-blur-md shadow-inner py-3 text-center text-gray-500 text-xs">
      <p>&copy; {currentYear} AI Content Generator · Built for Evaluation</p>
    </footer>
  );
}

export default Footer;

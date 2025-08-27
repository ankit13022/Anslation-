function Header() {
  return (
    <header className="w-full bg-gray-900/80 backdrop-blur-md shadow-sm py-2 px-6 text-center sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-indigo-400">
        AI Content Generator
      </h1>
      <p className="mt-1 text-gray-400 text-sm">
        Ask anything → Get AI-powered answers
      </p>
    </header>
  );
}

export default Header;

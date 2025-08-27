import Header from "./components/Header";
import ContentGenerator from "./components/ContentGenerator";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <ContentGenerator />
      </main>
      <Footer />
    </div>
  );
}

export default App;

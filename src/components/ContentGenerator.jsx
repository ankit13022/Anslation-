import { useState, useRef, useEffect } from "react";

function ContentGenerator() {
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Always scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Handles sending user input and fetching AI response
  const handleGenerateContent = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic first.");
      return;
    }

    setError(null);
    setIsLoading(true);

    // Add user message to chat
    setMessages((prev) => [...prev, { role: "user", content: topic }]);
    setTopic("");

    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      if (!apiKey)
        throw new Error("API key missing! Add VITE_OPENAI_API_KEY to .env");

      const API_URL = "https://api.openai.com/v1/chat/completions";
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a helpful assistant." },
            ...messages,
            { role: "user", content: topic },
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error?.message || `API Error ${response.status}`
        );
      }

      const data = await response.json();
      const aiMessage =
        data.choices[0]?.message?.content?.trim() || "No content generated.";

      // Add AI response to chat
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiMessage },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto bg-gray-950/90 backdrop-blur-sm shadow-lg rounded-2xl overflow-hidden h-[80vh]">
      {/* Chat area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-dark">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-3 rounded-2xl max-w-[75%] text-sm leading-relaxed shadow-sm ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-gray-800 text-gray-200 rounded-bl-none"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {/* Typing dots while waiting for AI */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-gray-800 text-gray-400 text-sm shadow-sm flex items-center gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error message if something goes wrong */}
      {error && (
        <div className="px-4 py-2 text-sm text-red-400 bg-gray-900 border-t border-red-600 text-center">
          {error}
        </div>
      )}

      {/* Input bar */}
      <div className="border-t border-gray-800 bg-gray-900 px-4 py-3 flex gap-3 items-center">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          disabled={isLoading}
          onKeyDown={(e) => e.key === "Enter" && handleGenerateContent()}
        />
        <button
          onClick={handleGenerateContent}
          className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition disabled:opacity-50"
          disabled={isLoading}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ContentGenerator;

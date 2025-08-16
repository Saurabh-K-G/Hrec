import React, { useState } from "react";

export default function GrooveAuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      console.log("Signing Up with", email, password);
    } else {
      console.log("Logging In with", email, password);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white">
      {/* Centered Logo */}
      <div className="flex-grow flex items-center justify-center">
        <h1 className="text-5xl font-bold tracking-widest">GROOVE</h1>
      </div>

      {/* Bottom Input Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full p-4 bg-gray-900 border-t border-gray-700"
      >
        <div className="max-w-md mx-auto space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-gray-800 text-white rounded-md border border-gray-600"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-gray-800 text-white rounded-md border border-gray-600"
            required
          />
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-md"
          >
            {isSignUp ? "Sign Up" : "Log In"}
          </button>
          <div className="text-center text-sm">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              className="text-blue-400 underline ml-1"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "Log In" : "Sign Up"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

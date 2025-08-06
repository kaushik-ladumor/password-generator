import React, { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [number, setNumber] = useState(true);
  const [char, setChar] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (char) str += "`~{}[]()@#$%^&*!?+-/";

    for (let i = 1; i <= length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }

    setPassword(pass);
  }, [length, number, char]);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, char, passwordGenerator]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-900 via-gray-900 to-gray-800 px-4">
      <div className="w-full max-w-xl glassmorphism rounded-2xl shadow-xl p-8 border border-gray-700">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-6 tracking-wide">
          🔐 Secure Password Generator
        </h1>

        <div className="flex gap-3 items-center mb-6">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="flex-1 p-3 rounded-lg bg-white/90 text-black font-mono font-semibold text-lg outline-none"
          />
          <button
            onClick={copyPassword}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg font-medium h-13"
          >
            Copy
          </button>
        </div>

        <div className="flex flex-col gap-4 text-white text-sm">
          <div className="flex justify-between items-center">
            <label className="font-medium text-base">Password Length: {length}</label>
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              className="w-2/3 accent-orange-500"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="font-medium">Include Numbers</label>
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumber((prev) => !prev)}
              className="w-5 h-5 accent-orange-500"
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="font-medium">Include Special Characters</label>
            <input
              type="checkbox"
              checked={char}
              onChange={() => setChar((prev) => !prev)}
              className="w-5 h-5 accent-orange-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

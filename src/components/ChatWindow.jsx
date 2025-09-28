import React, { useState } from "react";
import axios from "axios";

function ChatWindow() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const handleClick = async () => {
    try {
        setLoading(true)
      const result = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          contents: [
            {
              parts: [
                {
                  text: question,
                },
              ],
            },
          ],
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": "",
          },
        }
      );
      console.log(result)
      setAnswer(result?.data?.candidates[0]?.content?.parts[0]?.text)
       setLoading(false)
    } catch {
      alert("Error");
    }
  };
  return (
    <div className="w-full">
      <div className="max-w-[1200px] mx-auto">
       {
        !answer &&  <div className="min-h-[85vh] flex flex-col items-center justify-start pt-[20%]">
          <h1 className="text-5xl text-[#4c98f3]">Hello, Mithun</h1>
          <h2 className="text-3xl mt-3 text-[#909192]">
            Want to try out a few things ?
          </h2>
          
        </div>
       }
       {
        answer && <div className="min-h-[85vh] flex flex-col pt-[20%] gap-20">
            <div className="flex justify-end">
                <div className="bg-[#343537] p-5 rounded-xl">{question}</div>
            </div>
<p className="text-white">{answer}</p>
        </div>
       }
        {loading && <p className="mb-5">Loading....</p>}
        <div className="min-h-[15vh]">
            
          <div className="border-1 border-[#909192] rounded-2xl p-5">
            <input
              className="text-[#909192] w-full py-3 text-xl border-0 outline-0"
              type="text"
              placeholder="Ask Gemini"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onFocus={() => {
                setAnswer('')
              }}
            />
            <div className="flex justify-between mt-5">
              <div className="flex gap-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#8a8c8c"
                >
                  <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#8a8c8c"
                >
                  <path d="M440-120v-240h80v80h320v80H520v80h-80Zm-320-80v-80h240v80H120Zm160-160v-80H120v-80h160v-80h80v240h-80Zm160-80v-80h400v80H440Zm160-160v-240h80v80h160v80H680v80h-80Zm-480-80v-80h400v80H120Z" />
                </svg>
              </div>
              {!question && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#8a8c8c"
                >
                  <path d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm0-240Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm40-360q17 0 28.5-11.5T520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480Z" />
                </svg>
              )}
              {question && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#8a8c8c"
                  className="cursor-pointer"
                  onClick={handleClick}
                >
                  <path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l240 60-240 60v140Zm0 0v-400 400Z" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;

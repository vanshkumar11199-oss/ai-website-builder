import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import { MdOutlineArrowUpward } from "react-icons/md";
import { ImNewTab } from "react-icons/im";
import { IoMdDownload } from "react-icons/io";
import { BiSolidShow } from "react-icons/bi";
import { FaEyeSlash } from "react-icons/fa";
import Editor from "@monaco-editor/react";
import { RiComputerLine } from "react-icons/ri";
import { FaTabletAlt } from "react-icons/fa";
import { ImMobile2 } from "react-icons/im";
import { IoMdClose } from "react-icons/io";
import { toast } from "react-toastify";
import { FadeLoader } from "react-spinners";

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [isShowCode, setIsShowCode] = useState(false);
  const [isInNewTab, setIsInNewTab] = useState(false);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  const [code, setCode] = useState(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-[10px]">
  <h1 class="text-[30px] font-[700]">Welcome to WebBuilder</h1>
</body>
</html>
    `
  );

  

  function extractCode(response) {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  }

  const downloadCode = () => {
    let filename = "webBuilderCode.html";
    let blob = new Blob([code], { type: "text/plain" });
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      getResponse();
    }
  };
  async function getResponse() {
  if (loading) return; // prevent double click

  if (prompt.trim() === "") {
    toast.error("Please enter a prompt!");
    return;
  }

  const currentPrompt = prompt; // store prompt
  setPrompt(""); // clear input immediately
  setLoading(true);

  try {
    const text_prompt = `
You are an expert frontend developer and UI/UX designer.

Below is the CURRENT website HTML code:
-----------------------------------
${code}
-----------------------------------

The user wants to UPDATE / MODIFY this website based on the new request below.

Rules:
- Modify the existing website instead of creating a new one
- Keep structure, styles, and sections unless the user asks to change them
- Improve or add features based on the request
- Return the FULL updated HTML file
- Output ONLY a single fenced code block, nothing else

User update request:
${currentPrompt}
`;

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: text_prompt }),
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 429) {
        toast.error("Rate limit exceeded. Try again in a few seconds.");
      } else if (response.status === 403) {
        toast.error("API access denied.");
      } else {
        toast.error(data.error || "Something went wrong. Try again!");
      }
      return;
    }

    setCode(extractCode(data.text));
  } catch (err) {
    console.error(err);
    toast.error("Network error. Please try again.");
  } finally {
    setLoading(false);
  }
}


  const openInNewTab = () => {
    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg-color)", color: "var(--text-color)" }}
    >
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-6 md:py-[40px]">
        <h3 className="text-[30px] font-[700]">
          Create beautiful websites with{" "}
          <span className="bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent">
            WebBuilder
          </span>
        </h3>
        <p className="sub-text mt-2 text-[16px]">
          Describe your website and AI will code for you.
        </p>

        <div className="inputBox w-full md:w-[40vw]">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your website..."
          ></textarea>
          {prompt !== "" && (
            <i
              onClick={getResponse}
              className="sendIcon absolute right-4 bottom-4 text-[20px] w-[35px] h-[35px] flex items-center justify-center bg-[#9933ff] text-white rounded-full cursor-pointer transition-all duration-300 hover:opacity-[.8]"
            >
              <MdOutlineArrowUpward />
            </i>
          )}
        </div>

        <p className="text-[20px] font-[700] mt-[18vh]">
          Your AI-Generated Website will appear here.
        </p>
      </div>

      <div className="preview w-full max-w-[1200px] mx-auto mt-10">
        <div className="header w-full min-h-[70px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 md:px-[50px]">
          <h3 className="font-bold text-[16px]">Live Preview</h3>

          <div className="icons flex flex-wrap items-center gap-2 sm:gap-3">
            <div
              onClick={openInNewTab}
              className="icon !w-[auto] !p-[12px] flex items-center gap-[10px]"
            >
              <span className="hidden sm:inline">Open in new tab</span>
              <ImNewTab />
            </div>

            <div
              onClick={downloadCode}
              className="icon !w-[auto] !p-[12px] flex items-center gap-[10px]"
            >
              <span className="hidden sm:inline">Download</span>
              <IoMdDownload />
            </div>
            <div
              onClick={() => setIsShowCode(!isShowCode)}
              className="icon !w-[auto] p-2 sm:p-[12px] flex items-center gap-2"
            >
              {isShowCode ? "Hide Code" : "Show & Edit Code"}{" "}
              {isShowCode ? <FaEyeSlash /> : <BiSolidShow />}
            </div>
          </div>
        </div>

        <div className="preview-body h-[50vh] md:h-[600px] w-full bg-white">
          {isShowCode ? (
            <Editor
              onChange={(newVal) => setCode(newVal)}
              height="100%"
              theme={theme === "dark" ? "vs-dark" : "light"}
              defaultLanguage="html"
              value={code}
            />
          ) : loading ? (
            <div className="w-full h-full flex items-center justify-center flex-col bg-[var(--bg-color)]">
              <FadeLoader color="#9933ff" />
              <h3 className="text-[23px] mt-4 font-semibold">
                <span className="bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent">
                  Generating
                </span>{" "}
                your website...
              </h3>
            </div>
          ) : (
            <iframe
              srcDoc={code}
              className="w-full h-full border-none"
              title="preview"
            ></iframe>
          )}
        </div>
      </div>

      {/* --- THE MISSING MODAL SECTION --- */}
      {isInNewTab && (
        <div className="modelCon fixed inset-0 z-[999] bg-black bg-opacity-80 flex items-center justify-center">
          <div className="modelBox bg-white text-black w-[90%] h-[90%] rounded-lg overflow-hidden flex flex-col">
            <div className="header w-full px-[50px] h-[70px] flex items-center justify-between border-b">
              <h3 className="font-[700]">Device Preview</h3>

              <div className="icons flex flex-wrap items-center gap-3">
                <div className="icon">
                  <RiComputerLine />
                </div>
                <div className="icon">
                  <FaTabletAlt />
                </div>
                <div className="icon">
                  <ImMobile2 />
                </div>
              </div>

              <div className="icons">
                <div className="icon" onClick={() => setIsInNewTab(false)}>
                  <IoMdClose />
                </div>
              </div>
            </div>
            <iframe
              srcDoc={code}
              className="w-full flex-grow newTabIframe"
              title="modal-preview"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

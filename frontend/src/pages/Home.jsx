import React, { useContext, useState, useEffect, useRef } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";
import { BiMenuAltRight } from "react-icons/bi";
import { CgMenuRight } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";

const Home = () => {
  const navigate = useNavigate();
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(userDataContext);
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const isSpeakingRef = useRef(false);
  const [ham, setHam] = useState(false);
  const recognitionRef = useRef(null);
  const isRecognizingRef = useRef(false); // tracks if the assistant is listening
  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      console.log(error);
      setUserData(null);
    }
  };

  const startRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
        setListening(true);
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error("Recognition error:", error);
        }
      }
    }
  };

  const speak = (text) => {
    const utterence = new SpeechSynthesisUtterance(text);
    utterence.lang = "en-US";
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find((v) => v.lang === "en-US");
    if (englishVoice) {
      utterence.voice = englishVoice;
    }
    isSpeakingRef.current = true;
    utterence.onend = () => {
      setAiText("");
      isSpeakingRef.current = false;
      setTimeout(() => {
        startRecognition();
      }, 800);
    };
    synth.cancel();
    synth.speak(utterence);
  };

  const handleCommand = (data) => {
    const { type, userInput, response } = data;
    speak(response);

    if (type === "google-search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    if (type === "calculator-open") {
      window.open(`https://www.google.com/search?q=calculator`, "_blank");
    }

    if (type === "instagram-open") {
      window.open(`https://www.instagram.com`, "_blank");
    }

    if (type === "facebook-open") {
      window.open(`https://www.facebook.com`, "_blank");
    }

    if (type === "weather-show") {
      window.open(`https://www.google.com/search?q=weather`, "_blank");
    }

    if (type === "youtube-search" || type === "youtube-play") {
      const query = encodeURIComponent(userInput);
      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        "blank"
      );
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("SpeechRecognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    (recognition.continuous = true), (recognition.lang = "en-US");
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    let isMounted = true;

    const startTimeout = setTimeout(() => {
      if (isMounted && !isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log("Recognition requested to start");
        } catch (e) {
          if (e.name !== "InvalidStateError") {
            console.log(e);

          }
        }
      }
    }, 1000);

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);
      if (isMounted && !isSpeakingRef.current) {
        setTimeout(() => {
          if (isMounted) {
            try {
              recognition.start();
              console.log("Recognition started");
            } catch (e) {
              if (e.name !== "InvalidStateError") console.error(e);
            }
          }
        }, 1000);
      }
    };

    recognition.onerror = (event) => {
      console.warn("Recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (event.error !== "aborted" && isMounted && !isSpeakingRef.current) {
        setTimeout(() => {
          if (isMounted) {
            try {
              recognition.start();
              console.log("Recognition started");
            } catch (e) {
              if (e.name !== "InvalidStateError") console.error(e);
            }
          }
        }, 1000);
      }
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      setUserText(transcript);

      if (
        transcript.toLowerCase().includes(userData.assistantName.toLowerCase())
      ) {
        setAiText("");
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        const data = await getGeminiResponse(transcript);
        handleCommand(data);
        setAiText(data.response);
        setUserText("");
      }
    };

    window.speechSynthesis.onvoiceschanged = () => {
      const greeting = new SpeechSynthesisUtterance(`Hello
          ${userData.name}, what can I help you with ?`);
      greeting.lang = "en-US";
      window.speechSynthesis.speak(greeting);


      return () => {
        isMounted = false;
        clearTimeout(startTimeout);
        recognition.stop();
        setListening(false);
        isRecognizingRef.current = false;
      };
    }
  }, []);

  return (
    <div
      className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
    flex justify-center items-center flex-col gap-[15px] overflow-hidden"
    >
      <CgMenuRight
        onClick={() => setHam(true)}
        className="lg:hidden text-white absolute top-[20px] cursor-pointer right-[20px] h-[25px] w-[25px]"
      />
      <div
        className={`absolute lg:hidden top-0 w-full h-full bg-[#00000070] backdrop-blur-lg p-[20px]
  flex flex-col gap-[20] items-start transition-transform duration-300
  ${ham ? "translate-x-0" : "translate-x-full hidden"}`}
      >
        <RxCross1
          onClick={() => setHam(false)}
          className="text-white absolute top-[20px] cursor-pointer right-[25px] h-[25px] w-[25px]"
        />
        <button
          className="min-w-[150px] h-[60px]  text-black px-10
        font-semibold bg-white rounded-full text-[19px] cursor-pointer"
          onClick={handleLogOut}
        >
          Log Out
        </button>
        <button
          className="min-w-[150px] h-[60px] text-black px-[20px] py-[10px]
        font-semibold bg-white  rounded-full text-[19px] cursor-pointer mt-5"
          onClick={() => navigate("/customize")}
        >
          Customize your Assistant
        </button>

        <div className="w-full h-[1px] bg-gray-400 mt-2">
          <h1 className="text-white font-semibold text-[19px] mt-1">History</h1>

          <div
            className="w-full h-[500px] overflow-auto flex flex-col text-white gap-[20px]"
            style={{ scrollbarWidth: "none" }}
          >
            {userData.history?.map((his, index) => (
              <span key={index} className="text-gray-300 text-[16px]">
                {his}
              </span>
            ))}
          </div>
        </div>
      </div>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] text-black px-10
        font-semibold absolute hidden lg:block top-[20px] right-[20px] bg-white rounded-full text-[19px] cursor-pointer"
        onClick={handleLogOut}
      >
        Log Out
      </button>
      <button
        className="min-w-[150px] h-[60px] mt-[30px] text-black px-[20px] py-[10px]
        font-semibold bg-white absolute hidden lg:block top-[100px] right-[20px] rounded-full text-[19px] cursor-pointer"
        onClick={() => navigate("/customize")}
      >
        Customize your Assistant
      </button>
      <div
        className="w-[300px] mt-10 h-[400px] flex justify-center
      items-center overflow-hidden rounded-4xl shadow-lg"
      >
        <img
          src={userData?.assistantImage}
          alt=""
          className="h-full object-cover"
        />
      </div>
      <h1 className="text-white text-[18px] font-semibold">
        I'm {userData?.assistantName}
      </h1>
      {!aiText && <img src={userImg} alt="" className="w-[200px]" />}
      {aiText && <img src={aiImg} alt="" className="w-[200px]" />}
      <h1
        className="text-white text-[18px] font-semibold
      text-wrap"
      >
        {userText ? userText : aiText ? aiText : null}
      </h1>
    </div>
  );
};

export default Home;

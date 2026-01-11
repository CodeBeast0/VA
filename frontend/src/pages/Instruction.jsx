import React from "react";
import { useNavigate } from "react-router-dom";
import { MdKeyboardBackspace } from "react-icons/md";

const Instruction = () => {
    const navigate = useNavigate();

    return (
        <div
            className="w-full  bg-gradient-to-t from-[black] to-[#030353]
    flex justify-center items-center flex-col p-[20px] relative text-white"
        >
            <MdKeyboardBackspace
                className="absolute top-[30px] left-[30px]
              text-white w-[25px] cursor-pointer h-[25px]"
                onClick={() => {
                    navigate("/customize");
                }}
            />

            <div className="max-w-[800px] w-full bg-[#ffffff1a] p-8 rounded-2xl backdrop-blur-sm border border-[#ffffff33] shadow-xl">
                <h1 className="text-[30px] font-bold text-center mb-8">
                    How to Use the <span className="text-blue-200">Virtual Assistant</span>
                </h1>

                <div className="space-y-6">
                    <div className="bg-[#0000004d] p-4 rounded-xl border-l-4 border-blue-400">
                        <h3 className="text-xl font-semibold mb-2 text-blue-200">Open in a Compatible Browser</h3>
                        <p className="text-gray-200 leading-relaxed">
                            For optimal performance, please use a browser that supports speech recognition, such as Google Chrome.
                        </p>
                    </div>

                    <div className="bg-[#0000004d] p-4 rounded-xl border-l-4 border-blue-400">
                        <h3 className="text-xl font-semibold mb-2 text-blue-200">Enable Microphone and Pop-Ups</h3>
                        <p className="text-gray-200 leading-relaxed">
                            Make sure to allow microphone access and enable pop-ups to ensure full functionality of the assistant.
                        </p>
                    </div>

                    <div className="bg-[#0000004d] p-4 rounded-xl border-l-4 border-blue-400">
                        <h3 className="text-xl font-semibold mb-2 text-blue-200">Troubleshooting</h3>
                        <p className="text-gray-200 leading-relaxed">
                            If you encounter any issues, simply refresh the page to reset the assistant.
                        </p>
                    </div>

                    <div className="bg-[#0000004d] p-4 rounded-xl border-l-4 border-blue-400">
                        <h3 className="text-xl font-semibold mb-2 text-blue-200">Activate the Assistant</h3>
                        <p className="text-gray-200 leading-relaxed">
                            The assistant will only respond when you say its name, so be sure to address it before giving commands.
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex justify-center">
                    <button
                        className="min-w-[150px] h-[50px] text-black
        font-semibold bg-white rounded-full text-[18px] cursor-pointer hover:bg-blue-100 transition-colors duration-300 shadow-lg"
                        onClick={() => navigate("/")}
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Instruction;

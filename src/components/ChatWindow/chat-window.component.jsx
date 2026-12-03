import { BsFillSendFill } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import { IoCallSharp } from "react-icons/io5";

import { useState } from "react";

import InputField from "../input.component";

const ChatWindow = () => {
  const [input, setInput] = useState("");
  console.log("input is ::", input);

  const handleInput = (val) => {
    // console.log(val);
    setInput(val);
  };

  const handleSendMessage = () => {
    console.log("you clocked handle ssend message button");

    socket.emit("on-send-message", input, currentUser?.id);
  };
  return (
    <>
      <div className="w-1/2 h-screen border-4 border-green-300">
        {/* {conversations.length == 0 ? 
            ( */}
        {/* <div className="flex flex-col gap-y-1 border justify-center items-center h-full">
                <p className="text-xl font-semibold">Start a conversation</p>
                <div className="text-2xl">
                  ➕
                </div>
              </div> */}
        {/* ) 
            : */}
        <div className="flex flex-col">
          {/* header */}
          <div className="h-[12vh] flex items-center">
            <div className="w-[80%] bg-gray-100 rounded-full h-[8vh] mx-auto px-10 py-1 flex justify-between items-center">
              <div className="flex items-center gap-x-3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0nDCKf3WQaR7alHtPpTG9NQcI4Wfkndq0dFBt_GvxUw&s"
                  height="30"
                  width="30"
                />
                <div className="flex flex-col text-[12px]">
                  <p className="m-0 font-semibold">Aqsa Nazeer</p>
                  <p className="m-0">online</p>
                </div>
              </div>
              <div>
                <IoCallSharp size={24} />
              </div>
            </div>
          </div>

          {/* body */}
          <div className="flex-1 px-3 py-1 flex flex-col gap-y-2 overflow-y-auto border-b">
            <div className="bg-gray-100 rounded-b-xl rounded-tr-xl p-2 w-[fit-content] max-w-[370px]">
              lorem ipsum
            </div>
            <div className="bg-blue-400 text-white rounded-b-xl rounded-tl-xl p-2 w-[fit-content] max-w-[400px] ml-auto">
              lorem ipsum ..... lorem ipsum
            </div>
            <div className="bg-gray-100 rounded-b-xl rounded-tr-xl p-2 w-[fit-content] max-w-[370px]">
              lorem ipsum ..... lorem ipsum .....
            </div>
            <div className="bg-blue-400 text-white rounded-b-xl rounded-tl-xl p-2 w-[fit-content] max-w-[400px] ml-auto">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum .....
            </div>{" "}
            <div className="bg-gray-100 rounded-b-xl rounded-tr-xl p-2 w-[fit-content] max-w-[370px]">
              lorem ipsum
            </div>
            <div className="bg-blue-400 text-white rounded-b-xl rounded-tl-xl p-2 w-[fit-content] max-w-[400px] ml-auto">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum
              ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem
              ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum .....
              lorem ipsum .....
            </div>{" "}
            <div className="bg-gray-100 rounded-b-xl rounded-tr-xl p-2 w-[fit-content] max-w-[370px]">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum
              .....
            </div>
            <div className="bg-blue-400 text-white rounded-b-xl rounded-tl-xl p-2 w-[fit-content] max-w-[400px] ml-auto">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum
              .....
            </div>
            <div className="bg-gray-100 rounded-b-xl rounded-tr-xl p-2 w-[fit-content] max-w-[370px]">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum
              .....
            </div>
            <div className="bg-blue-400 text-white rounded-b-xl rounded-tl-xl p-2 w-[fit-content] max-w-[400px] ml-auto">
              lorem ipsum ..... lorem ipsum ..... lorem ipsum ..... lorem ipsum
              .....
            </div>
          </div>

          {/* footer */}
          <div className="h-[12vh] flex items-center">
            <div className="w-[95%] mx-auto flex  gap-x-4 items-center">
              <InputField onInput={handleInput} />
              <BsFillSendFill size={22} onClick={handleSendMessage} />
              <FaPlus size={22} />
            </div>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

export default ChatWindow;

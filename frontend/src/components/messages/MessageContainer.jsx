import React, { useEffect } from "react";
import Messages from "./Messages";
import MessageInput from "./MessageInput";
import { TiMessages } from "react-icons/ti";
import useConversation from "../../zustand/useConversation";
import { useAuthContext } from "../../context/AuthContext";

const MessageContainer = () => {

  const { selectedConversation, setSelectedConversation } = useConversation();
  const { authUser } = useAuthContext();

  useEffect(() => {
    
    // cleanup function (unmounts)
    return () => setSelectedConversation(null);
  }, [setSelectedConversation])


  return (
    <div className="md:min-w-[450px] flex flex-col  p-4 rounded-lg shadow-lg">
      {!selectedConversation ? (
        <NoChatSelected authUser={authUser} />
      ) : (
        <>
          <div className="flex items-center justify-between mb-2  bg-gray-700 p-3 rounded-md">
            <span className="text-gray-300 text-sm">Conversation with</span>
              <span className="text-blue-400 font-bold text-lg">{selectedConversation.fullName}</span>
          </div>
          <div className="divider my-0 px-0 h-1" />
          <Messages />
          <div className="divider my-0 py-0 h-1" />
          <MessageInput />
        </>
      )}
    </div>
  );
};

export default MessageContainer;

const NoChatSelected = ({authUser}) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2">
        <p>Welcome 👋 {authUser.fullName}</p>
        <p>Select a chat to start messaging</p>
        <TiMessages className="text-3xl md:text-6xl text-center" />
      </div>
    </div>
  );
};
























// STARTER CODE SNIPPET
// const MessageContainer = () => {
//   return (
//     <div className="md:min-w-[450px] flex flex-col  p-4 rounded-lg shadow-lg">
//       <div className="flex items-center justify-between mb-2  bg-gray-700 p-3 rounded-md">
//         <span className="text-gray-300 text-sm">Conversation with</span>
//         <span className="text-blue-400 font-bold text-lg">John Doe</span>
//       </div>
//       <div className="divider my-0 px-0 h-1" />
//       <Messages />
//       <div className="divider my-0 py-0 h-1" />
//       <MessageInput />
//     </div>
//   );
// };

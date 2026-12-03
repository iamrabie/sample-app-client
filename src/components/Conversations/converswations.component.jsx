const Conversations = ({onClick}) => {
    return(
        <>
         <div className="w-[25%] bg-blue-200/30 h-screen border-4 border-purple-300">
               <button onClick={onClick}>logout</button>
               <hr />
               <div>
                 <p className="text-xl px-2 font-semibold">Conversations</p>
               </div>
            </div>
        </>
    );
}

export default Conversations;
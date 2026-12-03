import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/yap/users", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setUsers(data?.data))
      .catch((err) => {
        console.log(err.message);
      });
  }, []);
  return (
    <>
      <div className="w-[25%] bg-blue-200/30 h-screen border-4 border-red-400">
        <div className="flex gap-x-2 border items-center justify-center mb-3">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0nDCKf3WQaR7alHtPpTG9NQcI4Wfkndq0dFBt_GvxUw&s"
            alt="logo"
            height="50"
            width="50"
            className="rounded-full"
          />
          <div className="flex flex-col">
            <p className="text-lg font-semibold">Rabia Zahid</p>
            <p className="text-sm">My Account</p>
          </div>
        </div>
        {/* <hr className="bg-gray-200 h-1" /> */}
        <div className="w-[250px] mx-auto ">
          {users.map((user) => (
            <div
              className="flex gap-x-3 py-4 !border-b border-gray-300 items-center cursor-pointer"
              onClick={() => handleSetSelectedUser(user)}
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0nDCKf3WQaR7alHtPpTG9NQcI4Wfkndq0dFBt_GvxUw&s"
                width="35"
                height="35"
                className="rounded-full"
              />
              <div className="flex flex-col">
                <p className="font-semibold">{user.name}</p>
                <p className="text-[12px]">{user.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Users;

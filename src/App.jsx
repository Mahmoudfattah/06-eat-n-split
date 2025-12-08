
// /* section 8 project eat in out */
// import { useState } from "react";
// const initialFriends = [
//   {
//     id: 118836,
//     name: "Clark",
//     image: "https://i.pravatar.cc/48?u=118836",
//     balance: -7,
//   },
//   {
//     id: 933372,
//     name: "Sarah",
//     image: "https://i.pravatar.cc/48?u=933372",
//     balance: 20,
//   },
//   {
//     id: 499476,
//     name: "Anthony",
//     image: "https://i.pravatar.cc/48?u=499476",
//     balance: 0,
//   },
// ];

// export default function App() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [friends, setFriends] = useState(initialFriends);
//   const [splitBill, setSplitBill] = useState(null);

//   function handleAddFriend(friend) {
//     setFriends((friends) => [...friends, friend]);
//     setIsOpen(false);
//   }

//   function handleClickOpen() {
//     setIsOpen((isOpen) => !isOpen);
   
//   }

//   function handleSelectFriend(friend) {
//     setSplitBill((cur) => cur?.id === friend.id ? null : friend);
//   }

//   function handleSplitBill(value) {
 
//     setFriends((friends) => friends.map(friend => friend.id === splitBill.id ? {...friend, balance: friend.balance + value} : friend));
//     setSplitBill(null);

//   }

//   return (
//     <div className="app">
//       <div className="sidebar">
//         <FriendList
//           friends={friends}
//           onSelectFriend={handleSelectFriend}
//           splitBill={splitBill}
//         />
//         <FormAddFriend isOpen={isOpen} onAddFriend={handleAddFriend} />
//         <Button onClick={handleClickOpen}>{isOpen ? "Close" : "Add Friend"}</Button>
//       </div>
//       {splitBill && <FormSplitBill splitBill={splitBill} onSplitBill={handleSplitBill} />}
//     </div>
//   );
// }

// function FriendList({ friends, onSelectFriend, splitBill }) {
//   return (
//     <>
//       <ul>
//         {friends.map((friend) => (
//           <Friend
//             friend={friend}
//             key={friend.id}
//             onSelectFriend={onSelectFriend}
//             splitBill={splitBill}
//           />
//         ))}
//       </ul>
//     </>
//   );
// }

// function Friend({ friend, onSelectFriend, splitBill }) {
//   const isSelected = splitBill?.id === friend.id;
//   return (
//     <div>
//       <li className={isSelected ? "selected" : ""}>
//         <img src={friend.image} alt={friend.name} />
//         <h3>{friend.name}</h3>
//         {friend.balance < 0 && (
//           <p className="red">
//             {" "}
//            أنت مدين لـ {friend.name} بمبلغ ${Math.abs(friend.balance)}
//           </p>
//         )}
//         {friend.balance > 0 && (
//           <p className="green">
//             {" "}
//             {friend.name} مدين لك بمبلغ ${Math.abs(friend.balance)}
//           </p>
//         )}
//         {friend.balance === 0 && <p> أنت و {friend.name} متساويان </p>}
//         <Button onClick={() => onSelectFriend(friend)}>
//           {isSelected ? "Deselect" : "Select"}
//         </Button>
//       </li>
//     </div>
//   );
// }

// function FormAddFriend({ isOpen, onAddFriend }) {
//   const [name, setName] = useState("");
//   const [image, setImage] = useState("https://i.pravatar.cc/48");
//   const id = crypto.randomUUID();

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (!name || !image) return;
//     const item = { id: id, name, image: `${image}?=${id}`, balance: 0 };
//     onAddFriend(item);
//     setName("");
//     setImage("https://i.pravatar.cc/48");
//   }

//   return (
//     <>
//       {isOpen && (
//         <>
//           <form className="form-add-friend" onSubmit={handleSubmit}>
//             <label> Friend name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//             <label> Image URL</label>
//             <input
//               type="text"
//               value={image}
//               onChange={(e) => setImage(e.target.value)}
//             />
//             <Button>Add </Button>
//           </form>{" "}
//         </>
//       )}
//     </>
//   );
// }

// function FormSplitBill({ splitBill , onSplitBill }) {

//   const [billValue, setBillValue] = useState("");
//   const [paidByUser, setPaidByUser] = useState("");
//   const totalValue = billValue ? billValue - paidByUser : "";
//   const [whoIsPaying, setWhoIsPaying] = useState("you");

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (!billValue || !paidByUser) return;
//     onSplitBill(whoIsPaying === "you" ? totalValue : -paidByUser);

//   }

//   return (
//     <form className="form-split-bill" onSubmit={handleSubmit}>
//       <h2>.تقسيم فاتورة مع {splitBill.name}</h2>
//       <label>. قيمة الفاتورة</label>
//       <input type="number" value={billValue} onChange={(e) => setBillValue(Number(e.target.value))} />
//       <label>. مصاريفك</label>
//       <input type="number" value={paidByUser} onChange={(e) => setPaidByUser(Number(e.target.value) > billValue ? paidByUser : Number(e.target.value))} />
//       <label>. {splitBill.name} مصاريف</label>
//       <input type="number" disabled value={totalValue} />
//       <label>. من سيدفع الفاتورة؟ </label>
//       <select value={whoIsPaying} onChange={(e) => setWhoIsPaying(e.target.value)}>
//         <option value="you">You</option>
//         <option value="friend">{splitBill.name}</option>
//       </select>
//       <Button> Split bill </Button>
//     </form>
//   );
// }

// function Button({ children, onClick }) {
//   return (
//     <button className="button" onClick={onClick}>
//       {children}
//     </button>
//   );
// }


/* section 8 project eat in out */
import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [splitBill, setSplitBill] = useState(null);

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
    setIsOpen(false);
  }

  function handleClickOpen() {
    setIsOpen((isOpen) => !isOpen);
  }

  function handleSelectFriend(friend) {
    setSplitBill((cur) => (cur?.id === friend.id ? null : friend));
  }

  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === splitBill.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSplitBill(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={friends}
          onSelectFriend={handleSelectFriend}
          splitBill={splitBill}
        />
        <FormAddFriend isOpen={isOpen} onAddFriend={handleAddFriend} />
        <Button onClick={handleClickOpen}>
          {isOpen ? "Close" : "Add Friend"}
        </Button>
      </div>

      {splitBill && (
        <FormSplitBill splitBill={splitBill} onSplitBill={handleSplitBill} />
      )}
    </div>
  );
}

function FriendList({ friends, onSelectFriend, splitBill }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelectFriend={onSelectFriend}
          splitBill={splitBill}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelectFriend, splitBill }) {
  const isSelected = splitBill?.id === friend.id;

  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>

      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance === 0 && (
        <p className="neutral">You and {friend.name} are even</p>
      )}

      <Button onClick={() => onSelectFriend(friend)}>
        {isSelected ? "Deselect" : "Select"}
      </Button>
    </li>
  );
}

function FormAddFriend({ isOpen, onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");
  const id = crypto.randomUUID();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return;

    const item = {
      id: id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };

    onAddFriend(item);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <>
      {isOpen && (
        <form className="form-add-friend" onSubmit={handleSubmit}>
          <label>Friend name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Image URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <Button>Add</Button>
        </form>
      )}
    </>
  );
}

function FormSplitBill({ splitBill, onSplitBill }) {
  const [billValue, setBillValue] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("you");

  const totalValue = billValue ? billValue - paidByUser : "";

  function handleSubmit(e) {
    e.preventDefault();
    if (!billValue || !paidByUser) return;

    onSplitBill(whoIsPaying === "you" ? totalValue : -paidByUser);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {splitBill.name}</h2>

      <label>Bill value</label>
      <input
        type="number"
        value={billValue}
        onChange={(e) => setBillValue(Number(e.target.value))}
      />

      <label>  Your expenses</label>
      <input
        type="number"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > billValue
              ? paidByUser
              : Number(e.target.value)
          )
        }
      />

      <label>{splitBill.name}'s expenses</label>
      <input type="number" disabled value={totalValue} />

      <label>Who is paying the bill?</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="you">You</option>
        <option value="friend">{splitBill.name}</option>
      </select>

      <Button>Split bill</Button>
    </form>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

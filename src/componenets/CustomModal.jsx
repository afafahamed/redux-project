import React from "react";
import { useSelector } from "react-redux";
import "./CustomModal.css"; // Modal style cheyyaan

const CustomModal = ({ id, setShowPopup }) => {
  // Store-il ninnu users-ne edukkunnu
  const allusers = useSelector((state) => state.app.users);

  // Click cheytha ID ulla user-ne maathram edukkunnu
  const singleUser = allusers.filter((ele) => ele.id === id);

  return (
    <div className="modalBackground">
      <div className="modalContainer">
        <button className="btn btn-danger" onClick={() => setShowPopup(false)}>Close</button>
        <div className="my-3">
           <h2>{singleUser[0].name}</h2>
           <h4>{singleUser[0].email}</h4>
           <p>Age: {singleUser[0].age}</p>
           <p>Gender: {singleUser[0].gender}</p>
        </div>
      </div>
    </div>
  );
};

export default CustomModal;
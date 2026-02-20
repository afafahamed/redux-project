import React, { useEffect, useState } from "react"; // 1. useState ivide add cheyyuka
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, showUser } from "../features/userDetailSlice";
import { Link } from "react-router-dom";
import CustomModal from "./CustomModal";

const Read = () => {
  const [id, setId] = useState();
  const [showPopup, setShowPopup] = useState(false);
  const dispatch = useDispatch();

  const { users, loading, searchData } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(showUser());
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }


  return (
    <div>
      {/* 2. Modal ivide display cheyyanam */}
      {showPopup && (
        <CustomModal 
          id={id} 
          setShowPopup={setShowPopup} 
        />
      )}

      <h2 className="text-center mb-4">All Data</h2>
      <div className="row justify-content-center">
      {users &&
        users
          .filter((ele) => {
            if (searchData.length === 0) {
              return ele;
            } else {
              return ele.name.toLowerCase().includes(searchData.toLowerCase());
            }
          })
          .map((ele) => (
            <div key={ele.id} className="col-12 col-md-6 col-lg-4 mb-4">
                <div className="card h-100 shadow-sm border-0 text-center p-3">
              <div className="card-body">
                <h5 className="card-title text-primary text-capitalize">{ele.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{ele.email}</h6>
                <p className="card-tex text-secondary">{ele.gender}</p>

               <div className="d-flex justify-content-center gap-2 mt-3">
                <button
                  className="btn btn-info btn-sm text-white"
                  onClick={() => {
                    setId(ele.id);
                    setShowPopup(true);
                  }}
                >
                  View
                </button>
                
                <Link to={`/edit/${ele.id}`} className="btn btn-warning btn-sm">
                  Edit
                </Link>
                
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch(deleteUser(ele.id))}
                >
                  Delete
                </button>
              </div>
            </div>
            </div>
            </div>
          ))}
    </div>
    </div>
  );
};

export default Read;
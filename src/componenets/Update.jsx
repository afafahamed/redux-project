import React, { useEffect,useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updateUser } from "../features/userDetailSlice";

const Update = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [updateData, setUpdateData] = useState();

  const { users, loading } = useSelector((state) => state.app);

  useEffect(() => {
    if (id) {
      const singleUser = users.filter((ele) => ele.id === id);
      setUpdateData(singleUser[0]);
    }
  }, []);

  const newData = (e) => {
    setUpdateData({ ...updateData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(updateUser(updateData));
    navigate("/read");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        {/* Shadow-um Padding-um nalki form-ine oru box aakki maatti */}
        <div className="col-md-6 shadow p-5 bg-white rounded text-center">
          <h2 className="mb-4">Edit User Details</h2>
          
          <form onSubmit={handleUpdate}>
            {/* Name Field */}
            <div className="mb-3">
              <label className="form-label fw-bold">Name</label>
              <input
                type="text"
                name="name"
                className="form-control text-center" // Input text center-il varaan
                value={updateData && updateData.name}
                onChange={newData}
                required
              />
            </div>

            {/* Email Field */}
            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control text-center"
                value={updateData && updateData.email}
                onChange={newData}
                required
              />
            </div>

            {/* Age Field */}
            <div className="mb-3">
              <label className="form-label fw-bold">Age</label>
              <input
                type="number"
                name="age"
                className="form-control text-center"
                value={updateData && updateData.age}
                onChange={newData}
                required
              />
            </div>

            {/* Gender Field - Radio buttons center aakki */}
            <div className="mb-4">
              <label className="form-label fw-bold d-block">Gender</label>
              <div className="d-flex justify-content-center gap-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={updateData && updateData.gender === "Male"} // Default select aayi varaan
                    onChange={newData}
                  />
                  <label className="form-check-label">Male</label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={updateData && updateData.gender === "Female"}
                    onChange={newData}
                  />
                  <label className="form-check-label">Female</label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary px-5 w-100">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Update;
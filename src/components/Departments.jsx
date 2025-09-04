import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";


export default function Departments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/departments")
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Our Departments</h2>
      <div className="row">
        {departments.map((dept) => (
          <div key={dept.dept_id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">{dept.dept_name}</h5>
                <p className="card-text">{dept.dept_description}</p>
                <button className="btn btn-primary">Explore</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

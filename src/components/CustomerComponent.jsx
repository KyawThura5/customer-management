import React, { useEffect, useState } from "react";
import {
  createCustomer,
  getCustomerById,
  updateCustomer,
} from "../services/CustomerService";
import { useNavigate, useParams } from "react-router-dom";

const CustomerComponent = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const { id } = useParams();
  const [errors, setError] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const navigator = useNavigate();

  function saveOrUpdateCustomer(e) {
    e.preventDefault();

    if (validationForm()) {
      const customer = { name, email, phone };
      console.log("Customer data: ", customer);
      if (id) {
        updateCustomer(id, customer)
          .then((response) => {
            console.log("Update Customer data: ", response.data);
            navigator("/customers");
          })
          .catch((error) => {
            console.error("There was an error updating the customer!", error);
          });
      } else {
        createCustomer(customer)
          .then((response) => {
            console.log("Insert Customer data: ", response.data);
            navigator("/customers");
          })
          .catch((error) => {
            console.error("There was an error creating the customer!", error);
          });
      }
    }
  }

  function cancel(e) {
    e.preventDefault();
    navigator("/customers");
  }

  function validationForm() {
    let valid = true;
    const errorsCopy = { ...errors };
    if (name.trim()) {
      errorsCopy.name = "";
    } else {
      errorsCopy.name = "Name is required";
      valid = false;
    }
    if (email.trim()) {
      errorsCopy.email = "";
    } else {
      errorsCopy.email = "Email is required";
      valid = false;
    }
    if (phone.trim()) {
      errorsCopy.phone = "";
    } else {
      errorsCopy.phone = "Phone is required";
      valid = false;
    }
    setError(errorsCopy);
    return valid;
  }

  function pageTitle() {
    if (id) {
      return <h2 className="text-center">Update Customer</h2>;
    } else {
      return <h2 className="text-center">Add Customer</h2>;
    }
  }

  useEffect(() => {
    if (id) {
      getCustomerById(id)
        .then((response) => {
          setName(response.data.name);
          setEmail(response.data.email);
          setPhone(response.data.phone);
        })
        .catch((error) => {
          console.error("There was an error fetching the customer!", error);
        });
    }
    return () => {
      console.log("CustomerComponent unmounted");
    };
  }, [id]);

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3 mt-5">
          {pageTitle()}
          <div className="card-body">
            <form>
              <div className="form-group mb-2">
                <label className="form-label">Customer Name:</label>
                <input
                  type="text"
                  placeholder="Enter Customer Name"
                  name="name"
                  className={`form-control ${errors.name ? "is-invalid" : ""} `}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Customer Email:</label>
                <input
                  type="email"
                  placeholder="Enter Customer Email"
                  name="email"
                  className={`form-control ${
                    errors.email ? "is-invalid" : ""
                  } `}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Customer Phone:</label>
                <input
                  type="text"
                  placeholder="Enter Customer Phone"
                  name="phone"
                  className={`form-control ${
                    errors.phone ? "is-invalid" : ""
                  } `}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone}</div>
                )}
              </div>

              <button
                className="btn btn-success"
                type="submit"
                onClick={saveOrUpdateCustomer}
              >
                Save
              </button>
              <button
                className="btn btn-danger"
                onClick={cancel}
                style={{ marginLeft: "10px" }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerComponent;

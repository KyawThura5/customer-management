import React, { useState, useEffect } from "react";
import { deleteCustomer, listCustomers } from "../services/CustomerService";
import { useNavigate } from "react-router-dom";

const ListCustomerComponent = () => {
  const [customers, setCustomers] = useState([]);

  const navigator = useNavigate();

  useEffect(() => {
    getAllCustomers();
  }, []);

  function getAllCustomers() {
    listCustomers()
      .then((response) => {
        setCustomers(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function addNewCustomer() {
    navigator("/add-customer");
  }

  function updateCustomer(id) {
    navigator(`/edit-customer/${id}`);
  }

  function removeCustomer(id) {
    deleteCustomer(id)
      .then((response) => {
        getAllCustomers();
      })
      .catch((error) => {
        console.error("There was an error deleting the customer!", error);
      });
  }

  return (
    <div className="container">
      <h2 className="text-center">List Of Employees</h2>
      <button className="btn btn-primary mb-2" onClick={addNewCustomer}>
        Add Customer
      </button>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Customer Email</th>
            <th>Customer Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => updateCustomer(customer.id)}
                >
                  Update
                </button>

                <button
                  className="btn btn-danger"
                  style={{ marginLeft: "10px" }}
                  onClick={() => removeCustomer(customer.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListCustomerComponent;

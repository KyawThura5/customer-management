import axios from "axios";
const REST_API_BASE_URL = "http://localhost:8080/api";

export const listCustomers = () => axios.get(REST_API_BASE_URL + "/customers");

export const createCustomer = (customer) =>
  axios.post(REST_API_BASE_URL + "/customer", customer);

export const getCustomerById = (customerId) =>
  axios.get(REST_API_BASE_URL + "/customer/" + customerId);

export const updateCustomer = (customerId, customer) =>
  axios.patch(REST_API_BASE_URL + "/customer/" + customerId, customer);

export const deleteCustomer = (customerId) =>
  axios.delete(REST_API_BASE_URL + "/customer/" + customerId);

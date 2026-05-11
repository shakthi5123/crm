"use client";

import { useState } from "react";

export default function SimpleCRM() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      status: "Pending",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "",
  });

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ADD CUSTOMER
  const addCustomer = () => {
    if (!form.name || !form.email || !form.status) return;

    const newCustomer = {
      id: Date.now(),
      ...form,
    };

    setCustomers([...customers, newCustomer]);

    setForm({
      name: "",
      email: "",
      status: "",
    });
  };

  // DELETE CUSTOMER
  const deleteCustomer = (id) => {
    const updated = customers.filter((item) => item.id !== id);
    setCustomers(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-8">
        
        {/* TITLE */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Simple CRM Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your customers easily
          </p>
        </div>

        {/* FORM */}
        <div className="grid md:grid-cols-4 gap-4 mb-10">
          
          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={form.name}
            onChange={handleChange}
            className="border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-blue-500"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
          </select>

          <button
            onClick={addCustomer}
            className="bg-blue-600 hover:bg-blue-700 transition text-white rounded-2xl px-6 py-3 font-semibold"
          >
            Add Customer
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          
          <table className="w-full border-collapse">
            
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-4 rounded-l-2xl">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Status</th>
                <th className="p-4 rounded-r-2xl">Action</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {customer.name}
                  </td>

                  <td className="p-4 text-gray-600">
                    {customer.email}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        customer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        deleteCustomer(customer.id)
                      }
                      className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
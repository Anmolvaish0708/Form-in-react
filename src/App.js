import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", country: "India", streetaddress: "", city: "", state: "", postalCode: "",
    comments: false, candidates: false, offers: false, pushNotifications: ""
  });

  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData(prevformData => ({
      ...prevformData,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("Finally Printing the form data");
    console.log(formData);
  }

  return (
    <div className='min-h-screen flex justify-center bg-gray-100 py-10 px-4'>
      <form onSubmit={submitHandler} className='bg-white shadow-lg rounded-lg p-6 w-full max-w-[600px]'>
        <h2 className='text-2xl font-bold mb-6 text-center text-gray-800'>User Registration</h2>

        {/* First Name */}
        <label htmlFor='firstName' className='block text-gray-700 font-medium'>First Name</label>
        <input 
          type="text"
          name="firstName"
          placeholder="Anmol"
          id="firstName"
          value={formData.firstName}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Last Name */}
        <label htmlFor='lastName' className='block text-gray-700 font-medium'>Last Name</label>
        <input 
          type="text"
          name="lastName"
          placeholder="Pandey"
          id="lastName"
          value={formData.lastName}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Email */}
        <label htmlFor='email' className='block text-gray-700 font-medium'>Email</label>
        <input 
          type="email"
          name="email"
          placeholder="anmolpandey0708@gmail.com"
          id="email"
          value={formData.email}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Country */}
        <label htmlFor='country' className='block text-gray-700 font-medium'>Country</label>
        <select 
          id='country' 
          name='country' 
          value={formData.country} 
          onChange={changeHandler} 
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>India</option>
          <option>United States</option>
          <option>Canada</option>
          <option>Mexico</option>
        </select>

        {/* Street */}
        <label htmlFor='streetaddress' className='block text-gray-700 font-medium'>Street Address</label>
        <input 
          type="text"
          name="streetaddress"
          placeholder="1234 Main St"
          id="streetaddress"
          value={formData.streetaddress}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* City */}
        <label htmlFor='city' className='block text-gray-700 font-medium'>City</label>
        <input 
          type="text"
          name="city"
          placeholder="Delhi"
          id="city"
          value={formData.city}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* State */}
        <label htmlFor='state' className='block text-gray-700 font-medium'>State/Province</label>
        <input 
          type="text"
          name="state"
          placeholder="Uttar Pradesh"
          id="state"
          value={formData.state}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Postal Code */}
        <label htmlFor='postalCode' className='block text-gray-700 font-medium'>Postal Code</label>
        <input 
          type="text"
          name="postalCode"
          placeholder="110001"
          id="postalCode"
          value={formData.postalCode}
          onChange={changeHandler}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Checkbox Section */}
        <fieldset className="mb-6">
          <legend className='text-lg font-semibold text-gray-800 mb-2'>By Email</legend>

          <div className='flex items-start gap-3 mb-3'>
            <input
              type="checkbox"
              id='comments'
              name='comments'
              onChange={changeHandler}
              checked={formData.comments}
              className="mt-1"
            />
            <div>
              <label htmlFor='comments' className='font-medium text-gray-700'>Comments</label>
              <p className="text-sm text-gray-500">Get notified when someone posts a comment.</p>
            </div>
          </div>

          <div className='flex items-start gap-3 mb-3'>
            <input
              type="checkbox"
              id='candidates'
              name='candidates'
              onChange={changeHandler}
              checked={formData.candidates}
              className="mt-1"
            />
            <div>
              <label htmlFor='candidates' className='font-medium text-gray-700'>Candidates</label>
              <p className="text-sm text-gray-500">Get notified when a candidate applies.</p>
            </div>
          </div>

          <div className='flex items-start gap-3'>
            <input
              type="checkbox"
              id='offers'
              name='offers'
              onChange={changeHandler}
              checked={formData.offers}
              className="mt-1"
            />
            <div>
              <label htmlFor='offers' className='font-medium text-gray-700'>Offers</label>
              <p className="text-sm text-gray-500">Get notified when offers are accepted or rejected.</p>
            </div>
          </div>
        </fieldset>

        {/* Radio Buttons */}
        <fieldset className="mb-6">
          <legend className='text-lg font-semibold text-gray-800 mb-2'>Push Notifications</legend>
          <p className="text-sm text-gray-500 mb-2">These are delivered via SMS to your mobile phone.</p>

          <div className="space-y-2">
            <div>
              <input
                type="radio"
                id="pushEverything"
                name="pushNotifications"
                value="Everything"
                onChange={changeHandler}
                className="mr-2"
              />
              <label htmlFor='pushEverything'>Everything</label>
            </div>

            <div>
              <input
                type="radio"
                id="pushEmail"
                name="pushNotifications"
                value="Same as email"
                onChange={changeHandler}
                className="mr-2"
              />
              <label htmlFor='pushEmail'>Same as email</label>
            </div>

            <div>
              <input
                type="radio"
                id="pushNothing"
                name="pushNotifications"
                value="No Push Notifications"
                onChange={changeHandler}
                className="mr-2"
              />
              <label htmlFor='pushNothing'>No Push Notifications</label>
            </div>
          </div>
        </fieldset>

        {/* Submit Button */}
        <button 
          type="submit" 
          className='w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-2 px-4 rounded-md'
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default App;


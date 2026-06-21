import React, { useEffect, useState, useContext } from 'react';
import { StoreContext } from '../context/storecontext';

const EnquiryList = () => {
  const { fetchEnquiries, isLoading, error } = useContext(StoreContext);
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const loadEnquiries = async () => {
      try {
        const data = await fetchEnquiries();
        setEnquiries(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadEnquiries();
  }, [fetchEnquiries]);

  if (isLoading) return <p>Loading enquiries...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Enquiries</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((enquiry) => (
            <tr key={enquiry._id}>
              <td>{enquiry.name}</td>
              <td>{enquiry.email}</td>
              <td>{enquiry.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnquiryList;
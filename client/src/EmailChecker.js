// // src/EmailChecker.js

// import React, { useState } from 'react';

// const EmailChecker = () => {
//   const [email, setEmail] = useState('');
//   const [emailExists, setEmailExists] = useState(null);
//   const [error, setError] = useState('');

//   const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(String(email).toLowerCase());
//   };

//   const checkEmailExists = async (email) => {
//     try {
//       // Simulate an API call to check if the email exists
//       const response = await fetch(`https://api.example.com/check-email?email=${email}`);
//       const data = await response.json();
//       setEmailExists(data.exists);
//     } catch (err) {
//       setError('Failed to check email existence');
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validateEmail(email)) {
//       setError('');
//       checkEmailExists(email);
//     } else {
//       setError('Invalid email format');
//     }
//   };

//   return (
//     <div>
//       <h2>Email Checker</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <button type="submit">Check Email</button>
//       </form>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//       {emailExists !== null && (
//         <p>
//           {emailExists ? 'Email exists' : 'Email does not exist'}
//         </p>
//       )}
//     </div>
//   );
// };

// export default EmailChecker;

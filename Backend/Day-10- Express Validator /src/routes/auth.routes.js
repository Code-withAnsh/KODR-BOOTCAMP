const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/user.model');

// Auth APIs ko define karne ke liye Express router banate hain.
const router = express.Router();

// Register request par pehle saare input validation rules chalte hain.
router.post(
  '/register',
  [
    body('name')
      .trim() // Name ke aage-peeche ke extra spaces hataata hai.
      .notEmpty() // Check karta hai ki name khaali na ho.
      .withMessage('Name is required'), // Validation fail ho to yeh message deta hai.
    // Email ko required rakhte hain aur uska format valid email jaisa check karte hain.
    body('email')
      .trim() // Email ke aage-peeche ke extra spaces hataata hai.
      .notEmpty() // Check karta hai ki email diya gaya hai.
      .withMessage('Email is required') // Email missing ho to yeh message deta hai.
      .bail() // Email missing ho to aage ke email checks rok deta hai.
      .isEmail() // Check karta hai ki email ka format valid hai.
      .withMessage('Enter a valid email address'), // Format galat ho to yeh message deta hai.
    // Phone number required hai aur uska format mobile number jaisa hona chahiye.
    body('phoneNumber')
      .trim() // Phone number ke aage-peeche ke extra spaces hataata hai.
      .notEmpty() // Check karta hai ki phone number diya gaya hai.
      .withMessage('Phone number is required') // Phone missing ho to yeh message deta hai.
      .bail() // Phone missing ho to aage ka format check rok deta hai.
      .isMobilePhone('any') // Check karta hai ki number kisi supported mobile format mein hai.
      .withMessage('Enter a valid phone number'), // Format galat ho to yeh message deta hai.
  ],
  async (req, res) => {
    // validationResult() request ke validation errors collect karta hai.
    const errors = validationResult(req);

    // Invalid input par 400 bhejte hain aur user ko errors batate hain.
    if (!errors.isEmpty()) { // isEmpty() true deta hai jab error list khaali ho.
      return res
        .status(400) // status() response ka HTTP status code set karta hai.
        .json({ errors: errors.array() }); // array() errors ko list banata hai; json() response bhejta hai.
    }

    try {
      // Mongoose model ka create() validated user ko MongoDB mein insert karta hai.
      const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        phoneNumber: req.body.phoneNumber,
      });

      // Naya user create ho jaaye to 201 status ke saath response bhejte hain.
      return res
        .status(201) // status() 201 yani resource created code set karta hai.
        .json(user); // json() created user ko response mein bhejta hai.
    } catch (error) {
      // Save fail ho to server log mein detail rakhte hain aur generic error bhejte hain.
      console.error('Registration failed:', error.message); // error ko server console mein log karta hai.
      return res
        .status(500) // status() server error code set karta hai.
        .json({ message: 'Registration failed' }); // json() client ko error response bhejta hai.
    }
  }
);

// Is router ko app.js mein mount karne ke liye export karte hain.
module.exports = router;

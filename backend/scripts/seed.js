import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Application from '../models/Application.js';

const daysAgo = (days) => {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() - days);
  return date;
};

const samples = [
  { companyName: 'Infosys', jobRole: 'Software Engineer Trainee', jobType: 'Full-time', location: 'Bengaluru', applicationDate: daysAgo(20), jobUrl: 'https://www.infosys.com/careers.html', salary: '₹4,00,000 per year', status: 'Interview', description: 'Entry-level role in application development.' },
  { companyName: 'Zoho', jobRole: 'Frontend Developer Intern', jobType: 'Internship', location: 'Chennai', applicationDate: daysAgo(14), jobUrl: 'https://www.zoho.com/careers/', salary: '₹25,000 per month', status: 'Selected', description: 'React and CSS work on internal products.' },
  { companyName: 'Flipkart', jobRole: 'Backend Engineer', jobType: 'Full-time', location: 'Remote', applicationDate: daysAgo(10), jobUrl: 'https://www.flipkartcareers.com/', salary: '', status: 'Applied', description: 'Node.js services for the catalogue platform.' },
  { companyName: 'TCS', jobRole: 'Associate Developer', jobType: 'Full-time', location: 'Pune', applicationDate: daysAgo(7), jobUrl: '', salary: '₹3,60,000 per year', status: 'Rejected', description: '' },
  { companyName: 'Swiggy', jobRole: 'Full Stack Intern', jobType: 'Internship', location: 'Bengaluru', applicationDate: daysAgo(5), jobUrl: 'https://careers.swiggy.com/', salary: '₹30,000 per month', status: 'Interview', description: 'MERN stack internship for the partner app team.' },
  { companyName: 'Razorpay', jobRole: 'Junior Web Developer', jobType: 'Part-time', location: 'Bengaluru', applicationDate: daysAgo(2), jobUrl: 'https://razorpay.com/careers/', salary: '₹15,000 per month', status: 'Applied', description: '' },
];

const run = async () => {
  await connectDB();
  const existing = await Application.countDocuments();
  if (existing > 0) {
    console.log(`Collection already has ${existing} application(s). Seed skipped.`);
  } else {
    await Application.insertMany(samples);
    console.log(`Inserted ${samples.length} sample applications.`);
  }
  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error('Seeding failed:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});

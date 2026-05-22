const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log('Request URL:', req.url);
  console.log('Request Method:', req.method);
  next();
});

// Course data array
let courses = [
  {
    id: 'WD101',
    title: 'Web Development',
    lecturer: 'Dr Smith',
    year: 2026,
  },
  {
    id: 'DB202',
    title: 'Databases',
    lecturer: 'Dr Smith',
    year: 2026,
  },
  {
    id: 'IS303',
    title: 'Information Security',
    lecturer: 'Dr Smith',
    year: 2026,
  },
];

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Express!</h1>
    <p>This is my COMP721 Lab 9 Node.js and Express application.</p>
    <ul>
      <li><a href="/about">About Page</a></li>
      <li><a href="/api/course">API Course JSON</a></li>
      <li><a href="/courses">All Courses</a></li>
      <li><a href="/courses/WD101">Course WD101</a></li>
    </ul>
  `);
});

// About route
app.get('/about', (req, res) => {
  res.send('About Page');
});

// JSON course route
app.get('/api/course', (req, res) => {
  res.json({
    id: 'WD101',
    title: 'Web Development',
    lecturer: 'Dr Smith',
    year: 2026,
  });
});

// POST submit route
app.post('/submit', (req, res) => {
  res.json({
    message: 'Data received',
    data: req.body,
  });
});

// GET all courses
app.get('/courses', (req, res) => {
  res.json({
    message: 'All courses returned successfully',
    courses: courses,
  });
});

// GET one course by ID
app.get('/courses/:id', (req, res) => {
  const course = courses.find((c) => c.id === req.params.id);

  if (!course) {
    return res.status(404).json({
      message: 'Course not found',
    });
  }

  res.json({
    message: 'Course found',
    course: course,
  });
});

// POST add a new course
app.post('/courses', (req, res) => {
  const newCourse = {
    id: req.body.id,
    title: req.body.title,
    lecturer: req.body.lecturer,
    year: Number(req.body.year),
  };

  if (
    !newCourse.id ||
    !newCourse.title ||
    !newCourse.lecturer ||
    !newCourse.year
  ) {
    return res.status(400).json({
      message: 'Please provide id, title, lecturer, and year',
    });
  }

  courses.push(newCourse);

  res.status(201).json({
    message: 'New course added successfully',
    course: newCourse,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express app running on http://localhost:${PORT}`);
});

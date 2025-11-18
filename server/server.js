const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Helper function to read mock data
const readMockData = (filename) => {
  const filePath = path.join(__dirname, 'mock-data', filename);
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(JSON.parse(data));
      }
    });
  });
};

// --- API Endpoints ---

// Login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const users = await readMockData('users.json');
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Dashboard
app.get('/api/dashboard', async (req, res) => {
  try {
    const dashboardData = await readMockData('dashboard.json');
    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard data' });
  }
});

// Classes
app.get('/api/classes', async (req, res) => {
  try {
    const classes = await readMockData('classes.json');
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching classes' });
  }
});

// Students
app.get('/api/students', async (req, res) => {
  try {
    const students = await readMockData('students.json');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching students' });
  }
});


app.listen(port, () => {
  console.log(`Mock API server listening at http://localhost:${port}`);
});

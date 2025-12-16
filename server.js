const express = require('express');
const app = express();
const port = 3000;

let users = [
 { id: 1, name: 'nicha', email: 'antony@example.com', age: 20 },
 { id: 2, name: 'Bob Davis', email: 'bob@example.com', age: 21 },
];

app.use(express.json()); // middleware to parse JSON

// GET all users
app.get('/users', (req, res) => {
 res.json(users);
});

// POST a new user
app.post('/users', (req, res) => {
 const newUser = req.body;
 newUser.id = users.length + 1;
 users.push(newUser);
 res.status(201).json(newUser);
});

// PUT (update) an existing user
app.put('/users/:id', (req, res) => {
 const userId = parseInt(req.params.id);
 const updatedUser = req.body;
 const userIndex = users.findIndex((user) => user.id === userId);

 if (userIndex !== -1) {
 users[userIndex] = { ...users[userIndex], ...updatedUser };
 res.json(users[userIndex]);
 } else {
 res.status(404).send('User not found');
 }
});

// DELETE a user
app.delete('/users/:id', (req, res) => {
 const userId = parseInt(req.params.id);
 users = users.filter((user) => user.id !== userId);
 res.status(204).send();
});

app.listen(port, () => {
 console.log(`Server running at http://localhost:${port}`);
});
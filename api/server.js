const express = require('express');
const app = express();
const port = 3030;

const events = [
  {
    "id": 1,
    "name": "Event Music Festival",
    "description": "This is a music festival that will be held in the city of New York.",
    "location": "New York",
    "price": 100,
    "image": "https://via.placeholder.com/150",
    "datetime": "2026-12-25T10:00:00Z"
  },
  {
    "id": 2,
    "name": "Event Art Festival",
    "description": "This is a art festival that will be held in the city of New York.",
    "location": "Los Angeles",
    "price": 100,
    "image": "https://via.placeholder.com/150",
    "datetime": "2026-06-25T10:00:00Z"
  },
  {
    "id": 3,
    "name": "Event Science Festival",
    "description": "This is a science festival that will be held in the city of New York.",
    "location": "New York",
    "price": 100,
    "image": "https://via.placeholder.com/150",
    "datetime": "2026-07-15T10:00:00Z"
  }
]

app.get('/events', (req, res) => {
  res.status(200).json(events);
});

app.get('/events/:id', (req, res) => {
  const event = events.find(event => event && event.id === req.params.id);
  if (event) {
    res.status(200).json(event);
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
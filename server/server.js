// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bcrypt = require('bcryptjs');
// require('dotenv').config({ debug: true }); // Enable dotenv debug
// console.log('MONGO_URI:', process.env.MONGO_URI);
// console.log('JWT_SECRET:', process.env.JWT_SECRET);
// // Initialize Express
// const app = express();

// // CORS configuration
// app.use(cors({
//   origin: 'http://localhost:5173',
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true,
// }));
// app.use(express.json());

// // MongoDB Schemas
// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
// });
// const messageSchema = new mongoose.Schema({
//   sender: { type: String, required: true },
//   content: { type: String, required: true },
//   timestamp: { type: Date, default: Date.now },
// });
// const User = mongoose.model('User', userSchema);
// const Message = mongoose.model('Message', messageSchema);

// // Routes
// app.get('/', (req, res) => res.send('Collaboration Platform API is running'));

// // Get all messages/tasks
// app.get('/api/messages', async (req, res) => {
//   try {
//     const messages = await Message.find().sort({ timestamp: -1 }).limit(50);
//     res.json(messages);
//   } catch (err) {
//     console.error('Error fetching messages:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // Create a new message/task
// app.post('/api/messages', async (req, res) => {
//   try {
//     const { sender, content } = req.body;
//     if (!sender || !content) {
//       return res.status(400).json({ error: 'Sender and content are required' });
//     }
//     const message = new Message({ sender, content });
//     await message.save();
//     res.status(201).json(message);
//   } catch (err) {
//     console.error('Error saving message:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // Sign-up
// app.post('/api/auth/signup', async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     if (!username || !password) {
//       return res.status(400).json({ error: 'Username and password are required' });
//     }
//     const existingUser = await User.findOne({ username });
//     if (existingUser) {
//       return res.status(400).json({ error: 'Username already exists' });
//     }
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = new User({ username, password: hashedPassword });
//     await user.save();
//     res.status(201).json({ message: 'User created', username });
//   } catch (err) {
//     console.error('Signup error:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // Sign-in
// app.post('/api/auth/signin', async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     if (!username || !password) {
//       return res.status(400).json({ error: 'Username and password are required' });
//     }
//     const user = await User.findOne({ username });
//     if (!user) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
//     res.json({ message: 'Signed in', username });
//   } catch (err) {
//     console.error('Signin error:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // MongoDB connection
// const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devconnect';
// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     app.listen(5000, () => {
//       console.log('Server running on http://localhost:5000');
//     });
//   })
//   .catch((err) => {
//     console.error('MongoDB connection error:', err);
//     process.exit(1);
//   });



// server/server.js
// 



// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ debug: true, path: path.resolve(__dirname, '.env') });

// Debug environment variables
console.log('MONGO_URI:', process.env.MONGO_URI);
console.log('JWT_SECRET:', process.env.JWT_SECRET);

// Initialize Express
const app = express();

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url} from Origin: ${req.get('Origin')}`);
  next();
});

// CORS configuration
// app.use(cors({
//   origin: (origin, callback) => {
//     const allowedOrigins = ['http://localhost:5173'];
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       console.error(`CORS error: Origin ${origin} not allowed`);
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'HEAD'],
//   credentials: true,
// }));

// server.js (modify CORS section)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'HEAD'],
  credentials: true,
}));
app.use((req, res, next) => {
  console.log(`CORS headers set for: ${req.get('Origin')}`);
  next();
});
app.use(express.json());

// MongoDB Schemas
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});
const User = mongoose.model('User', userSchema);
const Message = mongoose.model('Message', messageSchema);

// Routes
app.get('/', (req, res) => res.send('Collaboration Platform API is running'));

app.get('/api/messages', async (req, res) => {
  try {
    console.log('Fetching messages...');
    const messages = await Message.find().sort({ timestamp: -1 }).limit(50);
    res.json(messages);
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const { sender, content } = req.body;
    if (!sender || !content) {
      return res.status(400).json({ error: 'Sender and content are required' });
    }
    const message = new Message({ sender, content });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    console.error('Error saving message:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: 'User created', username });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ message: 'Signed in', username });
  } catch (err) {
    console.error('Signin error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devconnect';
mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(5000, () => {
      console.log('Server running on http://localhost:5000');
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
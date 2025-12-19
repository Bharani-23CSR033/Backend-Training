const express = require('express');
const connectDB = require('./Routers/Connection/connect');
const app = express();
app.use(express.json());


const studentRouter = require('./Routers/StudentRoutes');
const courseRouter = require('./Routers/CourseRoutes');
const authRouter = require('./Routers/AuthRoutes');

app.use('/auth', authRouter);
app.use('/', studentRouter);
app.use('/', courseRouter);
app.use('/api/courses', courseRouter);

// app.use('/', (req, res) => {
//   res.send("Hello from Express");
// });

connectDB()
	.then(() => {
		app.listen(3500, () => {
			console.log('Server running at http://localhost:3500');
		});
	})
	.catch(() => {
		process.exit(1);
	});
    
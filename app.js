require('dotenv').config();
require('express-async-errors');

const express = require('express');
const app = express();
const fileUpload = require('express-fileupload')

// use v2
const cloudinary = require('cloudinary').v2
cloudinary.config({
  cloud_name:process.env.CLOUD_NAME,
  api_key:process.env.CLOUD_API_KEY,
  api_secret:process.env.CLOUD_API_SECRET
})



// database
const connectDB = require('./db/connect');

// routers
const productRouter = require('./routes/productRoutes')

// error handler
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');

// 这行代码的作用相当于：监听所有的 GET 请求，如果请求的 URL 路径刚好和 public 文件夹里某个文件的路径一致，就把文件发回去。
app.use(express.static('./public'))
// 让你的 Express 应用能够自动解析传入请求中的 JSON 数据，并将解析后的数据放到 req.body 上。
app.use(express.json())
app.use(fileUpload({useTempFiles:true}))

app.get('/', (req, res) => {
  res.send('<h1>File Upload Starter</h1>');
});

app.use('/api/v1/products', productRouter)

// middleware
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);

    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`)
    );
  } catch (error) {
    console.log(error);
  }
};

start();

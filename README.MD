# Product API with Image Upload (Express + MongoDB + Cloudinary)

This project is a RESTful API built with Node.js + Express that allows you to:

📦 Create and retrieve products stored in MongoDB

🖼️ Upload product images: Locally to the server Or to Cloudinary (cloud image hosting)

🔗 Store image URLs or paths in the product database

❌ Handle errors using custom error classes

## 🚀 Features

Create products with name, price, and image

Upload images locally or to Cloudinary

Automatically remove temp files after cloud upload

Centralized error handling

Clean MVC project structure

## 📁 Project Structure
.
├── controllers/
│   ├── productController.js      # Create & get products
│   └── uploadsController.js      # Image upload logic
├── models/
│   └── Product.js                # Mongoose product schema
├── public/
│   └── uploads/                  # Local uploaded images
├── errors/
│   ├── bad-request.js
│   ├── not-found.js
│   ├── unauthenticated.js
│   └── index.js                  # Error exports
├── app.js                        # Express app setup
├── .env                          # Environment variables
└── package.json

## 🧪 API Endpoints
### 📌 Create Product POST /api/v1/products

Request Body (JSON)
``` json
{
  "name": "Running Shoes",
  "price": 89.99,
  "image": "https://res.cloudinary.com/your-cloud/image/upload/file-upload/shoes.jpg"
}
```

### 📌 Get All Products GET /api/v1/products

Response
``` json
{
  "products": [
    {
      "_id": "65a...",
      "name": "Running Shoes",
      "price": 89.99,
      "image": "https://res.cloudinary.com/..."
    }
  ]
}
``` 

### 📌 Upload Product Image (Cloudinary) POST /api/v1/products/uploads

Form‑Data
Key	Type	Value
image	File	jpg / png
Response
``` json
{
  "image": {
    "src": "https://res.cloudinary.com/your-cloud/image/upload/file-upload/image.jpg"
  }
}
``` 

📌 Upload Product Image (Local): Images are saved to: /public/uploads

Accessible via:

http://localhost:5000/uploads/image.jpg

## 🛠️ Tech Stack

Node.js

Express.js

MongoDB + Mongoose

Cloudinary

express-fileupload

http-status-codes

dotenv

### 🔧 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/yourusername/product-api.git
cd product-api

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
MONGO_URL=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

4️⃣ Run the server
npm run dev


Server runs at: http://localhost:5000

## 🧠 How Image Upload Works (Cloudinary)

Client uploads image using form-data

Image is temporarily stored on server

Uploaded to Cloudinary using cloudinary.uploader.upload()

Temp file is deleted using fs.unlinkSync()

Cloudinary secure_url is returned to client

URL is stored in MongoDB as image field

📦 Product Model
``` json
{
  name: String,
  price: Number,
  image: String
}
``` 


The image field stores a path or Cloudinary URL, not the image file itself.

## 🧹 Error Handling

Custom error classes are used:

BadRequestError

NotFoundError

UnauthenticatedError

All errors are centralized and returned with proper HTTP status codes.









// 这行代码的作用相当于：监听所有的 GET 请求，如果请求的 URL 路径刚好和 public 文件夹里某个文件的路径一致，就把文件发回去。
app.use(express.static('./public'))

// 让你的 Express 应用能够自动解析传入请求中的 JSON 数据，并将解析后的数据放到 req.body 上。
app.use(express.json())

| 写法                             | 实际等价                                | 说明            |
| ------------------------------ | ----------------------------------- | ------------- |
| `require('../errors')`         | `require('../errors/index.js')`     | 自动加载 index.js |
| `require('./some-folder')`     | `require('./some-folder/index.js')` | Node 默认行为     |
| `const { A } = require('...')` | 从导出对象里解构                            | 更简洁           |


1. 解构使用：
const { BadRequestError } = require('../errors')
throw new BadRequestError('No file uploaded')

2. 点语法使用：
const CustomError = require('../errors')
throw new CustomError.BadRequestError('No file uploaded')

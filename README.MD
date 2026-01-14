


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

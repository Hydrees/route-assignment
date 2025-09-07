// const http = require('node:http'); //module name

// const hostname = '127.0.0.1';//local host(e.g address)
// const port = 3000; // (house no)

// const server = http.createServer((req, res) => { //syntax for creating server and takes function(request, response)
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/plain'); //the properties
//     res.end('Hello, World!\n');
// });

// server.listen(port, hostname, () => {
//      console.log(`Server running at http://${hostname}:${port}/`);
//  });


// const fs = require('fs') //module name

// console.log('Starting file reading');

// fs.readFile('haleemah.txt', 'utf-8', (err, data) => { 
//       if (err){
//         console.error('Error reading the file', err)
//       }
//       console.log('File content loaded', data)
// }) ;

// console.log('Continuing other stuff ');

// const express = require('express')

// const app = express() //create instance at the express
// const port = 3000 // specify port

// app.get('/', (req, res) => {  // others Route: post, delete, put.
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })



const express = require('express')

const app = express() //create instance at the express
const port = 3000 // specify port


//1
app.get('/profile/:username', (req, res) => { // others Route: post, delete, put.
  const username = req.params.username;
  res.send('viewing the profile of ${username}')
})



// 2
const posts = [
  {id: 1, title: "First Post",
    content: "this is the first post."
  },
  {id: 2, title: "Second Post", 
    content: "this is the second post."
  },
  {id: 3, title: "Third Post",
    content: "this is the third post."
  }
];

// return all posts
app.get('/posts', (req, res) => {
  res.json(posts);
});

// return one post
app.get('/posts/:id', (req, res) => {
  const postId= parseInt(req.params.id);
  const post = post = post.find(p=> p.id === postId);

  if (post) {
    res.json(post);
  } else {
    res.status(404).send("post not found");
  }
});

// 3
app.get('/calculate', (req, res) => {
  const {num1, num2, op} = req.query;

  if (!num1 || !num2 || !op) {
    return 
    res.status(404).send("please provide num1, num2, and op.");
  }

  const n1= parseFloat(num1);
  const n2= parseFloat(num2);
  let result;

  switch (op) {
    case 'add':
      result = n1 + n2;
      res.send('The result of ${n1} + ${n2} is ${result}');
      break;
      case 'subtract' :
      result = n1 - n2;
      res.send('The result of ${n1} - ${n2} is ${result}')
      break;
      case 'multiply':
        result = n1 * n2;
        res.send('The result of ${n1} * ${n2} is ${result}')
        break;
        case 'divide':
          if (n2 === 0) {
            res.status(400).send("cannot divide by zero");
          } else {
            result =n1 / n2
            res.send('The result of ${n1} / ${n2} is ${result}')
          }
          break;
          default:
            res.status(404).send("Operation not supported. Use add, subtract, multiply, or divide");
  }
});

// 4 
app.get('/greet/:name', (req, res) => {
  const name = req.params.name;
  const salutation = req.query.salutation;

  if (salutation) {
    res.send('Hello, ${salutation} ${name}');
  }else {
    res.send('Hello, ${name}');
  }
});

// 5
app.get('/admin', (req,res) => {
  res.send("Welcome Admin")
});

app.get('/:username', (req,res) => {
  const username = req.params.username
  res.send("Welcome ${username")
});

app.use((req, rers) => {
  res.status(404).send("page not found");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})

// when i visit http://localhost:3000/admin, i will see "Welcome Admin"
// when i visit http://localhost:3000/John, i will see "Welcome John"
// if /admin come after /:username, then /admin would be treated as if the username was "admin".
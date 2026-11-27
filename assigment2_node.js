const Path =require("node:path")
const fs=require("node:fs")
const EventEmitter=require("node:events")
const emitter=new EventEmitter()
//Q1:Write a function that logs the current file path and directory
/*
const Path=require("node:path")
const FilePath=Path.resolve()
console.log({FilePath},Path.dirname(FilePath))
*/
//Q2:Write a function that takes a file path and returns its file name
/*
function FileName(FilePath){
    return(Path.basename(__filename))
}
console.log(FileName(Path.resolve))
*/
//Q3:Write a function that builds a path from an object
/*
function buildPath(object_){
    //return(Path.join((object_.dir),(object_.name),(object_.ext)))
    return(path.join(object_.dir,object_.name,object_.ext))
}
console.log(buildPath(
    {
        dir:"/folder", 
        name:"app",
        ext:".js"
    }
))
*/
//Q4:Write a function that returns the file extension from a given file path
/*
function FileExt(FilePath){
    return(Path.extname(FilePath))
}
const currentPath=Path.resolve(__filename)
console.log(currentPath)
console.log(FileExt(currentPath))
*/
//Q5:Write a function that parses a given path and returns its name and ext
/*
function parse(filePath){
   const ParsePath=Path.parse(filePath)
   console.log(ParsePath.name)
   console.log(ParsePath.ext)
}
const currentPath=Path.resolve(__filename)
parse(currentPath)
*/
//Q6:Write a function that checks whether a given path is absolute
/*
function whether(filePath){
    console.log(Path.isAbsolute(filePath))
}
const currentPath=Path.resolve(__filename)
whether(currentPath)
*/
//Q7:Write a function that joins multiple segments
/*
function joins(multipleSegments){
    console.log(Path.join(...multipleSegments))
}
joins([
    "src",
    "components", 
    "App.js"
])
*/
//Q8:Write a function that resolves a relative path to an absolute one
/*
function absolute(relativePath){
    return(Path.resolve(relativePath))
}
console.log(absolute("./index.js"))
*/
//Q9:Write a function that joins two paths
/*
function mergePaths(FirstPath,SecondPath){
    console.log(Path.join(FirstPath,SecondPath))
}
mergePaths("/folder","folder2/file.txt")
*/
//Q10:Write a function that deletes a file asynchronously
/*
function deletesFile(file) {
    fs.unlink(file, (error) => {
        if (error) {
            console.log(error);
        } else {
            console.log("File deleted successfully");
        }
    });
}
deletesFile("file.txt");
*/
//Q11: Write a function that creates a folder synchronously
/*
function createFolder(folderName){
    fs.mkdir(folderName,(err)=>{
        if(err){
            console.log(err)
        }
        else(
            console.log("success")
        )
    })
}
createFolder("Folder_Succes")
*/
//Q12:Create an event emitter that listens for a "start" event and logs a welcome message.
/*
emitter.on("start",()=>{
    console.log("Welcome event triggered!")
})
emitter.emit("start")
*/
//Q13:Emit a custom "login" event with a username parameter
/*
emitter.on("login",(name)=>{
    console.log(`User logged in:${name}`)
})
emitter.emit("login","Ahmed")
*/
//Q14:Read a file synchronously and log its contents
/*
const fs_2=require("node:fs")
fs_2.writeFileSync("syncFile","HEEEEEELo synchronous")
try{
    const data=fs_2.readFileSync("syncFile",{encoding:"utf-8"})
    console.log(data)
}
catch(err){
    console.log(err)
}
*/
//Q15:Write asynchronously to a file
/*
fs.writeFile("./async.txt", "Async save", (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File written successfully");
    }
})
*/
//Q16:Write a function that returns the OS platform and CPU architecture. 
/*
function checkExists(filePath) {
    return fs.existsSync(filePath);
}
console.log(checkExists("./notes.txt"));
*/
//Q17:Write a function that returns the OS platform and CPU architecture.
/*
function getOSInfo() {
    const os = require("node:os");
    console.log({
        Platform: os.platform(),
        Arch: os.arch()
    });
}
getOSInfo();
*/
//Q18:. Use a readable stream to read a file in chunks and log each chunk
/*
fs.writeFile("big.txt", "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", (err) => {
    if (err) {
        console.log(err);
    } else {
        const readStream = fs.createReadStream("./big.txt");

        readStream.on("data", (chunk) => {
            console.log(chunk.toString());
        });

        readStream.on("error", (err) => {
            console.log(err);
        });
    }
});
*/
//Q19:Use readable and writable streams to copy content from one file to another. (0.5 Grade)
/*
fs.writeFile("source.txt", "Hello, this is my source file", (err) => {
    if (err) {
        console.log(err);
    } else {
        const readStream = fs.createReadStream("./source.txt");
        const writeStream = fs.createWriteStream("./dest.txt");

        readStream.pipe(writeStream);

        writeStream.on("finish", () => {
            console.log("File copied using streams");
        });

        readStream.on("error", (err) => {
            console.log(err);
        });
    }
})
*/
//Q20: Create a pipeline that reads a file, compresses it, and writes it to another file
/*
const zlib = require("node:zlib");

fs.writeFile("data.txt", "Hello Node.js, this is compression test", (err) => {
    if (err) {
        console.log(err);
    } else {
        const readStream = fs.createReadStream("./data.txt");
        const writeStream = fs.createWriteStream("./data.txt.gz");
        const gzip = zlib.createGzip();

        readStream.pipe(gzip).pipe(writeStream);

        writeStream.on("finish", () => {
            console.log("File compressed successfully");
        });

        readStream.on("error", (err) => {
            console.log(err);
        });
    }
});
*/
//------------------------------------------------------------------------------------------------------------
//1)Create an API that adds a new user to your users stored in a JSON file (1 Grade)(ensure that the email of the new user doesn’t exist before)o URL: POST /user
//2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved
/*
const http = require("node:http");
const FILE = "users.json";

const readUsers = () => JSON.parse(fs.readFileSync(FILE, "utf-8"));
const writeUsers = (users) =>
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/user" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = readUsers();

      const exists = users.find((u) => u.email === newUser.email);
      if (exists) {
        res.statusCode = 409;
        return res.end(JSON.stringify({ message: "Email already exists" }));
      }

      const id = users.length ? users[users.length - 1].id + 1 : 1;
      users.push({ id, ...newUser });
      writeUsers(users);

      res.statusCode = 201;
      return res.end(JSON.stringify({ message: "User added successfully" }));
    });
  } else if (req.url.startsWith("/user/") && req.method === "PATCH") {
    const id = Number(req.url.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const data = JSON.parse(body);
      const users = readUsers();

      const index = users.findIndex((u) => u.id === id);
      if (index === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "User id not found" }));
      }

      if (data.email) {
        const emailUsed = users.find(
          (u) => u.email === data.email && u.id !== id
        );
        if (emailUsed) {
          res.statusCode = 409;
          return res.end(JSON.stringify({ message: "Email already exists" }));
        }
      }

      if (data.name !== undefined) users[index].name = data.name;
      if (data.age !== undefined) users[index].age = data.age;
      if (data.email !== undefined) users[index].email = data.email;

      writeUsers(users);
      return res.end(JSON.stringify({ message: "User updated successfully" }));
    });
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(3000, () => console.log("Server running on port 3000"));
*/
//3)Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade)
/*
const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/user" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const found = users.find((u) => u.email === newUser.email);
      if (found) {
        return res.end("Email already exists");
      }

      newUser.id = users.length + 1;
      users.push(newUser);
      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User added successfully");
    });
  } else if (req.url.split("/")[1] === "user" && req.method === "PATCH") {
    const id = req.url.split("/")[2];
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const user = users.find((u) => u.id == id);
      if (!user) {
        return res.end("User id not found");
      }

      if (data.name) user.name = data.name;
      if (data.age) user.age = data.age;
      if (data.email) user.email = data.email;

      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User updated successfully");
    });
  } else if (req.url.split("/")[1] === "user" && req.method === "DELETE") {
    const id = req.url.split("/")[2];
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

    const index = users.findIndex((u) => u.id == id);
    if (index === -1) {
      return res.end("User id not found");
    }

    users.splice(index, 1);
    fs.writeFileSync("users.json", JSON.stringify(users));
    res.end("User deleted successfully");
  }
});

server.listen(3000, () => {
  console.log("Server is running");
});
*/
//4)Create an API that gets all users from the JSON file. (1 Grade)
/*
const http = require("node:http");
const server = http.createServer((req, res) => {
  if (req.url === "/user" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const found = users.find((u) => u.email === newUser.email);
      if (found) {
        return res.end("Email already exists");
      }

      newUser.id = users.length + 1;
      users.push(newUser);
      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User added successfully");
    });
  } else if (req.url === "/user" && req.method === "GET") {
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
    res.end(JSON.stringify(users));
  } else if (req.url.split("/")[1] === "user" && req.method === "PATCH") {
    const id = req.url.split("/")[2];
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const user = users.find((u) => u.id == id);
      if (!user) {
        return res.end("User id not found");
      }

      if (data.name) user.name = data.name;
      if (data.age) user.age = data.age;
      if (data.email) user.email = data.email;

      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User updated successfully");
    });
  } else if (req.url.split("/")[1] === "user" && req.method === "DELETE") {
    const id = req.url.split("/")[2];
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

    const index = users.findIndex((u) => u.id == id);
    if (index === -1) {
      return res.end("User id not found");
    }

    users.splice(index, 1);
    fs.writeFileSync("users.json", JSON.stringify(users));
    res.end("User deleted successfully");
  }
});

server.listen(3000, () => {
  console.log("Server is running");
});
*/
//5)Create an API that gets User by ID. (1 Grade)
/*
const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/user" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const found = users.find((u) => u.email === newUser.email);
      if (found) {
        return res.end("Email already exists");
      }

      newUser.id = users.length + 1;
      users.push(newUser);
      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User added successfully");
    });
  } else if (req.url === "/user" && req.method === "GET") {
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
    res.end(JSON.stringify(users));
  } else if (req.url.split("/")[1] === "user" && req.method === "GET") {
    const id = req.url.split("/")[2];
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

    const user = users.find((u) => u.id == id);
    if (!user) {
      return res.end("User id not found");
    }

    res.end(JSON.stringify(user));
  } else if (req.url.split("/")[1] === "user" && req.method === "PATCH") {
    const id = req.url.split("/")[2];
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

      const user = users.find((u) => u.id == id);
      if (!user) {
        return res.end("User id not found");
      }

      if (data.name) user.name = data.name;
      if (data.age) user.age = data.age;
      if (data.email) user.email = data.email;

      fs.writeFileSync("users.json", JSON.stringify(users));
      res.end("User updated successfully");
    });
  } else if (req.url.split("/")[1] === "user" && req.method === "DELETE") {
    const id = req.url.split("/")[2];
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

    const index = users.findIndex((u) => u.id == id);
    if (index === -1) {
      return res.end("User id not found");
    }

    users.splice(index, 1);
    fs.writeFileSync("users.json", JSON.stringify(users));
    res.end("User deleted successfully");
  }
});

server.listen(3000, () => {
  console.log("Server is running");
});
*/

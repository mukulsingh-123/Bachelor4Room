const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// const cookieparser = require("cookie-parser");
// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookies", (req, res) =>{
//     res.cookie("madeIn", "India", {signed: true});
//     res.send("signed cookie sent");
// });

// app.get("/verify", (req, res) => { 
//     console.log("Signed Cookies:", req.signedCookies);     // Signed cookies only
//     res.send("verified");
// });

// app.get("/getcookies", (req, res) =>{
//     res.cookie("greet", "namaste");
//     res.cookie("madeIn", "India");
//     res.send("sent your some cookies");
// });

// app.get("/greet", (req, res) =>{
//     let {name = "anonymous"} = req.cookies;
//     res.send(`Hi, ${name}`);
// })

// app.get("/", (req, res) => {
//     console.dir(req.signedCookies);
//     res.send("Hii, i am root")
// })

// app.get("/",(req,res) => {
//     res.send("Hi, i am root")
// });

// app.use("/users", users);
// app.use("/posts", posts);

app.use(session({secret: "mysupersecretstring", resave: false, saveUninitialized: true}));
app.use(flash());
// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }

//     res.send(`you sent a request ${req.session.count} times`);
// })

app.use((req, res, next) =>{
  res.locals.successMsg = req.flash("success");
  res.locals.errorMsg = req.flash("error");
  next();
})

app.get("/register", (req,res) =>{
   let {name = "anonymous"} = req.query;
   req.session.name = name;
   if(name ==  "anonymous"){
      req.flash("success", "user not registered ");
   }else{
     req.flash("success", "user registered successfully!");
   }
   res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", {name: req.session.name});
});

app.get("/test", (req, res) =>{
    res.send("test successful!");
})
 

app.listen(3000, () =>{
    console.log("server is listening to 3000");
});

module.exports = app;
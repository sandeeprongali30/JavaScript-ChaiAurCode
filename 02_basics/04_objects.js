const tinderUser = new Object();
console.log(tinderUser);

tinderUser.id = "123abc";
tinderUser.name = "Sandeep Rongali";
tinderUser.age = 28;
tinderUser.isLoggedIn = true;

const anotherUser = {
  email: "sand@gmail.com",
  fullname: {
    userFullName: {
      firstName: "Sandeep",
      lastName: "Rongali",
    },
  },
};

console.log(tinderUser);
console.log(anotherUser.fullname.userFullName);
console.log(anotherUser.fullname.userFullName.firstName);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };
const obj3 = { 5: "e", 6: "f" };

// const obj4 = { obj1, obj2, obj3 }; // This is not same as assign and splash
// const obj4 = Object.assign(obj1, obj2, obj3);
// const obj4 = Object.assign({}, obj1, obj2, obj3);
const obj4 = { ...obj1, ...obj2, ...obj3 };
console.log(obj4);

const users = [
  {
    id: 1,
    email: "a@gmail.com",
  },
  {
    id: 2,
    email: "b@gmail.com",
  },
  {
    id: 3,
    email: "c@gmail.com",
  },
];
console.log(users);
console.log(users[2].email);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty("isLoggedIn"));

// Destructuring of Objects
const course = {
  courseName: "JS in Hindi",
  coursePrice: 999,
  courseInstructor: "Sandeep Rongali",
};

// const { courseInstructor } = course;
// console.log(courseInstructor);

const { courseInstructor: instructor } = course;
console.log(instructor);

# interface এবং type এর মধ্যে পার্থক্য গুলো হল ঃ

- প্রথম পার্থক্য দেখা যায় declaration এ যেমন ইন্টারফেস
  কে interface এবং type alias কে type দ্বারা declaration করা হয় ।
- বড় প্রজেক্টে Interface সাধারণত বেশি রিডেবল ও maintainable মনে করা হয়, আর Type দিয়ে বেশি flexibility পাওয়া যায় (যেমন union, conditional types), কিন্তু কিছু ক্ষেত্রে debugging একটু কঠিন হতে পারে।
- Interface সহজে extends করে বাড়ানো যায়, কিন্তু Type-এ union অথবা intersection দিয়ে করা যায়
  -Interface সাধারণত অবজেক্টের স্ট্রাকচার, ক্লাস কনট্রাক্ট এবং API shape নির্ধারণে বেশি উপযোগী। Type বেশি উপযুক্ত union, primitive alias, function type বা complex type তৈরির ক্ষেত্রে।

### উদাহরণ :

```ts
interface Person {
  name: string;
  age: number;
}
```

```ts
type Point = {
  x: number;
  y: number;
};
```

# union এবং intersection types এর উদাহরণ নিচে দেয়া হল ঃ

### union

```ts
type UserRole = "admin" | "user";
const getDashboard = (role: UserRole) => {
  if (role === "admin") {
    return "Admin Dashboard";
  } else if (role === "user") {
    return "User Dashboard";
  } else {
    return "Guest Dashboard";
  }
};
```

### intersection

```ts
type Employee = {
  id: number;
  name: string;
  phoneNo: string;
};
type Manager = {
  designation: string;
  teamSize: number;
};

type EmployeeManager = Employee & Manager;

const MdKhan: EmployeeManager = {
  id: 123,
  name: "Md khan",
  phoneNo: "0133",
  designation: "manager",
  teamSize: 4,
};
```

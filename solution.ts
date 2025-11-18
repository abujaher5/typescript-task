function formatValue(x: string | number | boolean) {
  if (typeof x === "string") {
    return x.toLocaleUpperCase();
  } else if (typeof x === "number") {
    const result = Number(x);
    return result * 10;
  } else {
    const result = !x;
    return result;
  }
}

function getLength(y: string | (number | string | boolean)[]) {
  if (typeof y === "string") {
    const result = y.length;
    return result;
  } else if (Array.isArray(y)) {
    const result = y.length;
    return result;
  }
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type FilterDataType = { title: string; rating: number };
function filterByRating(input: FilterDataType[]) {
  const result = input.filter((book) => {
    if (book.rating >= 0 && book.rating <= 5) {
      return book.rating >= 4;
    } else {
      throw new Error("rating must be between 0 and 5");
    }
  });
  return result;
}

type FilterActiveUser = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
function filterActiveUsers(input: FilterActiveUser[]): FilterActiveUser[] {
  const result = input.filter((user) => user.isActive === true);
  return result;
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(input: Book) {
  if (input.isAvailable === true) {
    console.log(
      `Title: ${input.title}, Author: ${input.author}, Published: ${input.publishedYear}, Available: Yes`
    );
  } else {
    console.log(
      `Title: ${input.title}, Author: ${input.author}, Published: ${input.publishedYear}, Available: No`
    );
  }
}
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

function getUniqueValues<T>(param1: T[], param2: T[]): T[] {
  const uniqueValues: T[] = [];
  for (let i = 0; i < param1.length; i++) {
    let isUnique = true;

    for (let j = 0; j < uniqueValues.length; j++) {
      if (param1[i] === uniqueValues[j]) {
        isUnique = false;

        break;
      }
    }
    if (isUnique) {
      uniqueValues[uniqueValues.length] = param1[i]; // Manual push
    }
  }

  for (let i = 0; i < param2.length; i++) {
    let isUnique = true;
    for (let j = 0; j < uniqueValues.length; j++) {
      if (param2[i] === uniqueValues[j]) {
        isUnique = false;
        break;
      }
    }
    if (isUnique) {
      uniqueValues[uniqueValues.length] = param2[i];
    }
  }

  return uniqueValues;
}

type ProductDetails = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (input: ProductDetails[]) => {
  return input.reduce((pValue, cValue) => {
    let discount = cValue.discount ?? 0;

    if (discount < 0 || discount > 100) {
      throw new Error("Discount must be between 0 and 100");
    }

    const productPrice = cValue.price * cValue.quantity;

    const discountAmount = (productPrice * discount) / 100;

    const productPriceDiscounted = productPrice - discountAmount;

    return pValue + productPriceDiscounted;
  }, 0);
};

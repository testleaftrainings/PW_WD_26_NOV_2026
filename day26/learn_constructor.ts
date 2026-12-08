// Define a class named LoginFunction.
class LoginFunction {

    // Declare a username property that can hold a string or undefined.
    public username: string | undefined;

    // Declare a constructor that accepts a username parameter.
    constructor(username: string) {

        // Assign the constructor parameter to the class property.
        this.username = username;

        // Print the username received by the constructor.
        console.log(username);

    }

}

// Create an object and pass the username to the constructor.
let loginObj = new LoginFunction("Demosalesmanager");

// Access and print the username property using the object.
console.log(loginObj.username);

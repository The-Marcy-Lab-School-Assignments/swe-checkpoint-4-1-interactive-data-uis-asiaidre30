# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

Asynchronous code means that the program can start something and move on without waiting for it to finish. For example when we use `fetch()`, it sends a request to get data from an API, but it does not pause the whole program while waiting for an response.

This is important beacuse JavaScript runs on a single thread, if everything had to wait for things like API calls, or file reads to finish, the app would freeze and things would be so slow. Asynchronous code keeps the app running fast and smooth and responsive. We usually handle it using `Promises` or `async/wait`

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

The difference between a `GET` and `POST` request is that a `GET` request is used to get data from a server. It does not change anything on the server. For example when you search something up on google or load Pokemon data from an API, Thats a GET request happening in the background. A `POST` request is used to send data to a server. It usually creates or updates something. For example when you log into a website, submit a form, or even post on social media, the app sends a POST request with your information.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

`Vite` is a tool developers use to build and run front-end apps. It gives you a fast development server and helps bundle your code for production.

It solves the problem of slow start up times in older tools such as webpack, vite loads files only when their needed, which makes it start almost instantly and update really fast when you make changes.

Alternatives are Webpack and Parcel , but vite is popular because its faster and easier to use for modern Javascript projects.

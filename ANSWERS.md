## EX 1

## Question: Your project now has two package.json files: one for the API and one for the client. Why? What would go wrong if you installed React in the API's package.json?

The project has two package.json files because the frontend (client) and backend (API) are separate applications with different dependencies. The API uses packages such as Express and Sequelize, while the client uses React and Vite. Installing React in the API's package.json would add an unnecessary dependency because React is used to build the frontend user interface, not to handle backend operations. Keeping them separate makes the project easier to organize and maintain.

## Question: What does Vite do for you while you run npm run dev? Try changing a text in App.tsx and saving. What happens in the browser?

Vite starts a local development server that allows me to run and test my React application in the browser. It also provides Hot Module Replacement (HMR), which automatically updates the browser when I change and save a file such as App.tsx. For example, if I change some text in App.tsx and save it, the browser immediately displays the updated text without requiring a manual page refresh. This makes frontend development faster and easier.

## Ex 2 

## Explore the object in the console, like in the video. Log response.data, then response.data.data. Which one is the list of books? Where do you find total? And where is the author's name?

When I log response.data, I get the the books array returned by the API. In my case, the array contains 16 books. The list of books is found in response.data. The total number of books can be found using response.data.length. The author's name is inside the Author object of each book and can be accessedwith response.data[0].Author.name. 

## Question: In your own words: what is CORS, and why did the browser block the request? Why did the same request work fine in Postman?

CORS (Cross-Origin Resource Sharing) is a security mechanism that controls which websites are allowed to access resources from another server.

The browser blocked the request because the backend didn't explicitly allow the frontend to access its resources.

The same request worked in Insomnia because doesnt have the browser's CORS security restrictions.

## Question: Why do we write origin: "http://localhost:5173" instead of allowing every origin? What would you have to change when the frontend is put online?

We specify origin: "http://localhost:5173" because it allows only our frontend development server to communicate with the backend.Allowing every origin (*) would mean that any website could make a requests to our API, which is less secure.

When putting the frontend online, we need to replace the localhost address with the actual deployed frontend URL.
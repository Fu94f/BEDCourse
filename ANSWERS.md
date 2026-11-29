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

## Ex 3

## Question: Why does React need a key on every item in a list? Why is book.id a better key than the index, especially once you can delete books?

React needs a key to identify each item in a list and keep track of changes when items are modified. Using book.id is better than using the index because every book has a unique ID.

## Question: Explain in your own words what useState and useEffect do in this component. What would happen if you removed the empty array [] from useEffect?

`useState` is used to store and manage data in a React component. In my project, I use it to save the books and authors fetched from the API. When the data changes, React updates the page to display the new info.

`useEffect` is used to run code when a component loads or when certain values change. In my project, I use it to fetch the books and authors when the page first loads.

If I remove the empty array [], useEffect will run after every render. Since fetching data updates the state and causes another render, this can create an infinite loop of API requests.

## Ex 4

## Question: What does event.preventDefault() do? Remove it and test. What happens, and why?

`event.preventDefault()` stops the browser from doing its default action like in this case, the browser would send the form to a web address and reload. When I remove `preventDefault()`, the page reloads and everything typed in disappears. The code never sent the book to the API. 

## Question: Why does the dropdown use the author's id as value and not the name? What could go wrong if the user typed the author_id by hand?

The database links a book to its author through the author_id column, so the API needs the id (since it is always unique) so the id correspond to exactly one author. With a dropdown, we avoid typos, or that the user uses text instead of numbers or any other chance that the request would fail or that a book is linked with the wrong author. The user can only choose authors that really exist while the code uses the id.

## Question: Your book rules now live in two places: src/schemas.ts in the API and client/src/schemas.ts in the client. What could go wrong when someone changes one and forgets the other? Can you think of a way to keep them in one place?


## Ex 5

## Now try to delete a book that has a loan (create one with POST /loans first). What happens? Look at the API terminal, the browser console and Sentry.

I have improved DELETE/books/:id so that it refuse to delete the item when the book has a loan to prevent that that data regarding the loan gets deleted.
I have added a check that asks the database how many loans point to a book and if there is at least one, the route stops with 409 (conflict),a message, and destroy() never runs.

I have also updated handleDelete , wrapping the request in a try/catch and aadding an Axios error that throws when the API answers with a failure status.When it is 409, which is the status the API uses when a book still has a loan, the user sees a specific message saying that this book has a loan and cannot be deleted. For any other failure, such as a server problem, there is a general message to warn the user thast the book was not deleted.

## Question: Explain what books.filter((book) => book.id !== id) does, step by step. Why do we make a new array instead of removing the book from the old one?

The `filter` method goes through the `books` array one at a time and runs the function `book.id !== id`, which answers (true or false)if the book is different from the one deleted. Then keeps or leaves out the book accordingly, and it returns the new array. So the result is a list with all the books except the deleted one. Then `setBooks` puts this new array in the state, and React shows the page without that book.

We need to make a new array because React decides to redraw by comparing the old state with the new state. If we removed the book from the old array, the array would still be the same object in memory while a new array is always seen as a change.

## Question: What happened when you deleted a book with a loan, and why? What should the user see on the page in that case?

Before updating DELETE, the book was deleted without any error, the page updated, and (after I check the table) the loan was removed.API simply ran `book.destroy()` and my database allowed it. This is a problem in a library, because the record of who borrowed the book is lost or broken without warnings.

In this case the user should see a clear message that the book has a loan and cannot be deleted, and the book should stay in the list. To do this, I fixed the code so that the book is removed from the list only after the API has really deleted it.

## EX 6

## Question: What's the difference between PUT and PATCH? What happens with PUT if the client forgets to send genre? And with PATCH?

PUT replaces the whole object, PATCH is a partial up date so it modifies only the parts selected.
With PUT, a missing filed is an error. In Insomnia the API answered 400 and a message that genre is missing.
With PATCH, a missing fild is fine, the book keeps its old genre.(There is no Patch in this project).

## Question: Why does the edit form fit PUT better than PATCH? Can you think of a button on the page where PATCH would fit better?

The edit form always has all the fields filled in, so replacing the whole book is the best choice. PATCH would need to be a one button per field,perhaps it would work better to update a if a loan is returned.
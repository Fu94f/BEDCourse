## Ex 1 
## Question: You added a new login method, but you didn't change the backend at all. Why does Fetch secure data still work?

Firebase creates the token, so the backend doesn't interact directly with GitHub or Google. They only confirm my identity. The backend just checks that the token is a valid Firebase token, so it works the same way for every login provider
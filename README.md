# Online-Fragrance-Shop-Angular

## Idea
```
A single page application that stores information about fragrances (reviews, ingredients, comments, orders etc.).
```

## Design
```
The frontend is built with Angular. The backend is built on Express.js and it is using MongoDB as database. The application is split into three parts:
```
   
## Public area
```
Guests are allowed into the system.
Guests can search fragrances.
Guests can only see the homepage.
```
   
## User area
```
Users can see fragrance details page.
Users can search fragrances.
Users can share their opinion/review in the comments section.
Users can delete their comments.
Users can like/dislike fragrances.
Users can order fragrances.
```
   
## Admin area
```
Admin can add new fragrances.
Admin can edit fragrance review.
Admin can delete fragrance review.
Admin can make comments in the comments section.
Admin can search fragrances.
Admin has right to delete user comments.
```

## Installation

Install dependencies for back-end and front-end.
```
npm i
```
Run the backend
```
node index / nodemon i  (port: 9999)
```
Run the frontend
```
ng s --o  (port: 4200)
```	  

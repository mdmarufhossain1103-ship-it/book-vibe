import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/homePage/HomePage";
import BookPage from "../pages/bookpage/BookPage";
import ErrorPage from "../pages/errorPage/ErrorPage";
import DetailsPage from "../pages/detailsPage/DetailsPage";



export const router = createBrowserRouter([
  {
   path:'/',
   Component:MainLayout,
   children:[
    {
      index:true,
      Component:HomePage,
    },
    {
      path:'/books',
      Component:BookPage,
    },
    {
      path:'/bookdetails/:bookId',
      Component:DetailsPage,
      loader: () => fetch ('/booksData.json')
    }
   ],
   errorElement:<ErrorPage></ErrorPage>
  },
]);

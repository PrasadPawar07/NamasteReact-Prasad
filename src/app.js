import React, {lazy, Suspense}  from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import AboutUs from "./Components/AboutUs";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import ContactUs from "./Components/ContactUs";
import Error from "./Components/Error";
import RestaurantDetails from "./Components/RestaurantDetails";
import Shimmer from "./Components/Shimmer";
// import Glocery from "./Components/Glocery";

// this is javascript code first----------------------

// var heading = document.createElement("h1");
// heading.innerHTML = "Hello world javascript";
// var root = document.getElementById("root");
// root.appendChild(heading);

// this is react code----------------------
// const heading = React.createElement("h1", {id: "heading"}, "Hello world from react");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// console.log(heading);

//nested structure using create element

// const parent = React.createElement("div", { id: "parentdiv" }, [
//   React.createElement("div", { key: 1, id: "childdiv" }, [
//     React.createElement("h1", { key: 2, id: "headingchild" }, "I'm h1 tag"),
//     React.createElement("h2", { key: 3, id: "headingchild02" }, "I'm h2 tag"),
//   ]),

//   React.createElement("div", { key: 4, id: "childdi2" }, [
//     React.createElement("h1", { key: 5, id: "headingchild2" }, "I'm h1 tag"),
//     React.createElement("h2", { key: 6, id: "headingchild3" }, "I'm h2 tag"),
//   ]),
// ]);

// from now onwards we will be using jsx  -- instead of using create element we can use jsx
// const jsxheading = <h1 className="heading">This is jsx heading</h1>;

// console.log(jsxheading);

// // functional component------------
// // one way
// const J1headingfunction = () => {
//   return <h1 className="heading2">This is jsx heading component Prasad </h1>;
// };

// another way for functional component
// const J2headingfunction = () => (
//   <div className="container">
//     <J1headingfunction />
//     <h1 className="heading">This is jsx heading component</h1>
//   </div>
// );
// functional component------------

// now starting normal app buidling----------------------------------------------------


const App = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

const Glocery = lazy(()=> import("./Components/Glocery"));

const approuter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
        errorElement: <Error />
      },
      {
        path: "/about",
        element: <AboutUs />,
        errorElement: <Error />
      },
      {
        path: "/contact",
        element: <ContactUs />,
        errorElement: <Error />
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantDetails />,
        //errorElement: <Error />
      },
      {
        path: "/glocery",
        element: <Suspense fallback={<Shimmer />}><Glocery /></Suspense>,
        //errorElement: <Error />
      }
    ],
    errorElement: <Error />
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxheading);
root.render(<RouterProvider router={approuter} />);

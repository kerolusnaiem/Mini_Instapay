import { BrowserRouter, Route, Routes } from "react-router-dom";
import InstapayPage from "./Pages/InstapayPage";
import LoginPage from "./Pages/LoginPage";







export default function App() {



  return (
    <div className="w-full h-dvh overflow-auto">
        <BrowserRouter>
         <Routes>
          <Route path="/insta" element={<InstapayPage/>}/>
          <Route path="/" element={<LoginPage/>}/>
          
         </Routes>
        
        </BrowserRouter>
    </div>
  )
}

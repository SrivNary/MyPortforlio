"use client"
import AboutMe from "./components/AboutMe/AboutMe";
import ContactPage from "./components/Contact/ContactPage";
import HomePageShow from "./components/HomePage/homePage";
import MyWorkPage from "./components/Mywork/MyWork";
import Homepage from "./components/Navbar/page";
import ServicePage from "./components/Service/PortforlioPage";


function App() {
  
  return (
    <>
      <Homepage></Homepage>
      <HomePageShow></HomePageShow>
      <AboutMe></AboutMe>
      <ServicePage></ServicePage>
      <MyWorkPage></MyWorkPage>
      <ContactPage></ContactPage>
    </>
  );
}

export default App;

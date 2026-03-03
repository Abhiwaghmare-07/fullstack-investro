import React from "react";

import Hero from "./Hero";

import LeftSection from "./LeftSection";

import RightSection from "./RightSection";

import Universe from "./Universe";

import Navbar from "../Navbar";

import Footer from "../Footer";

function PricingPage() {

return(
<>
<Hero />

<LeftSection 
 imageURL="media/images/kite.png" 
productName="Kite" 
productDescription="Our ultra-fast flagship trading platform with streaming market data advanced charts, and elegant UI, and more. Enjoy the kite experience seamlessly on your android and ios devices." 
tryDemo="" 
learnMore="" 
googlePlay=""
appStore=""
/>
<RightSection
imageURL="media/images/console.png" 
productName="Console" 
productDescription="the central dashboard for your investro account. gain insides into your trades and investments with indepth reports and visualisations." 

learnMore="" 
/>
<LeftSection 
 imageURL="media/images/coin.png" 
productName="Coin" 
productDescription="Buy direct mutual funds online, commission-free deliver directly to your demat account. Enjoy the investment experience on your android and ios devices." 
tryDemo="" 
learnMore="" 
googlePlay=""
appStore=""
/>
<RightSection
imageURL="media/images/kiteconnect.png" 
productName="Kite Connect API" 
productDescription="build powerful trading platform and experiences with our super simple HTTP/JSON API's. If your a startup , build your investment app and showcase it our clientbase." 

learnMore="" 
/>
<LeftSection 
 imageURL="media/images/varsity.png" 
productName="Varsity mobile" 
productDescription="An easy to grasp, collections of stock market lessons with indepth coverage and illustrations . Content is broken into bite-size cards to help you learn on the go." 
tryDemo="" 
learnMore="" 
googlePlay=""
appStore=""
/>

<p className="text-center mt-5 mb-5"> Want to know more about our Tecnology stack ? check out the investro . tech Blog </p>

<Universe />

</>
);

}
export default PricingPage;
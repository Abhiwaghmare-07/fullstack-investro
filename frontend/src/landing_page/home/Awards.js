import React from 'react';

function Awards() {
    return ( 
       <div className='container mt-5'>
        <div className='row'>
            <div className='col-6  p-5'>
                <img src='media/images/largestBroker.svg'/>
            </div>
            <div className='col-6 p-5 mt-3'>
                <h1>Largest Stock broker in India</h1>
                <p className='mb-5'>2+ million zerodha clients contribute to over 50% of all volumes in india in daily by trading and investing</p>
                <div className='row'>
                     <div className='col-6 '>
                        <ul>
                    <li>
                        <p>Future and Options</p>
                    </li>
                    <li>
                          <p>Commodity derivatives</p>
                    </li>
                    <li>
                           <p>Currency derivatives</p>
                    </li>
                </ul>
                     </div>
                     <div className='col-6'>
                         <ul>
                            <li>
                        <p>Stock & ipos</p>
                    </li>
                   
                    <li>
                          <p>Direct mutual funds</p>
                    </li>
                    <li>
                           <p>Bounds and Govt.Securities</p>
                    </li>
                </ul>
                     </div>
                     </div>
                     <img src='media/images/pressLogos.png' style={{width:'80%'}}/>
                 </div>
                
            
        </div>
       </div>
     );
}

export default Awards;
import React from 'react';

function Team() {
    return ( 
         <div className='container'>
            <div className='row p-5 mb-2  border-top'>
                <h1 className='fs-2 text-center'>People</h1>
                
            </div>
            <div className='row p-5 mt-1 text-muted ' style={{lineHeight:"1.8"}}>
                <div className="col-6 p-5">
                   <img src="media/images/nithinKamath.jpeg" style={{borderRadius:"100%",width:"70%"}} className='mb-4 mx-5 pl-5'/>
                   <div className='mx-1'>
                   <h4 className='text-center fs-8'> Samarth Kshirsagar</h4>
                <h5 className='text-center fs-8'>Founder, CEO of Kshirsagar indus.</h5></div>
                      </div>
                    <div className="col-6 p-5">
                        
                          <p> Samarth bootstrapped and founded Investro in 2024 with a vision to simplify investing and make financial markets accessible to everyone. After observing the challenges faced by retail investors, he built Investro to create a smarter, faster, and more transparent trading experience.</p>
                          <p>
Today, Investro is focused on redefining how young investors approach the stock market by combining technology, data, and simplicity.</p>
<p>
He actively studies market trends, fintech innovations, and user behavior to continuously improve the platform.
Building innovative financial products is his passion.

                        </p>
                        <p>Connect on  <a href="">Homepage</a>/<a href="">TradingQnA</a>/<a href="">Twitter</a></p>
                  </div>
                </div>
            </div>
     );
}

export default Team;
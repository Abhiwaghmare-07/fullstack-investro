import React from 'react';

function Universe() {
    return (
        <div className='container mt-5'>
            <div className='row text-center'>
                   <h1>The Investro Universe</h1>
                   <p>Extend your trading away and investment experience even further with our parterner platfroms</p>
              
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/smallcaseLogo.png"style={{width:"50%"}}/> 
                    <p className='text-small text-muted'>Thematic investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/streakLogo.png" style={{width:"50%"}}/>
                      <p className='text-small text-muted'>Algo and statergic platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/sensibullLogo.svg" style={{width:"50%"}}/> 
                      <p className='text-small text-muted'>option trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src= "media/images/smallcaseLogo.png"style={{width:"50%"}}/> 
                      <p className='text-small text-muted'>Asset management</p>
                </div>
                 <div className='col-4 p-3 mt-5'>
                    <img src="media/images/goldenpiLogo.png" style={{width:"50%"}}/> 
                      <p className='text-small text-muted'>Bonds Trading platfrom</p>
                </div>
                 <div className='col-4 p-3 mt-5'>
                    <img src="media/images/dittoLogo.png" style={{width:"50%"}} />
                      <p className='text-small text-muted'>insurrance</p>
                </div>
                <button className='p-2 btn btn-primary fs-5' style={{width:"20%", margin: "0 auto"}}>SignUp Now</button>
            </div>
</div>
        
    );
}

export default Universe;
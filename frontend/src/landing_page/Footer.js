import React from 'react';

function Footer() {
    return (
        <footer style={{backgroundColor:"rgb(250,250,250)"}}>
        <div className='container border-top mt-5' >
            <div className='row mt-5'>
                <div className='col'>
                    <img src="media/images/logo1.png" style={{ width: "50%" }} />
                    <p>&copy; 2010 - 2026, Not investro Broking Ltd.<br />all right reserved.</p>
                </div>
                <div className='col'><p>Company</p>

                    <a href="" style={{textDecoration:"none"}}>About</a><br />
                    <a href="" style={{textDecoration:"none"}}>Producats</a><br />
                    <a href="" style={{textDecoration:"none"}}> Pricing</a><br />
                    <a href="" style={{textDecoration:"none"}}>Referraal programme</a><br />
                    <a href="" style={{textDecoration:"none"}}>Careers</a><br />
                    <a href="" style={{textDecoration:"none"}}>Zerodhaa.tech</a><br />
                    <a href="" style={{textDecoration:"none"}}>Press &a media</a><br />
                    <a href="" style={{textDecoration:"none"}}>Zerodha cares</a><br />
                </div>
                <div className='col'><p>Support</p>
                    <a href="" style={{textDecoration:"none"}}>Contact</a><br />
                    <a href="" style={{textDecoration:"none"}}>Support portal</a><br />
                    <a href="" style={{textDecoration:"none"}}> Z-connect blog</a><br />
                    <a href="" style={{textDecoration:"none"}}>List of charges</a><br />
                    <a href="" style={{textDecoration:"none"}}>Downloads &resources</a><br />
                </div>
              
                <div className='col' style={{textDecoration:"none"}}><p>Account</p>
                    <a href="" style={{textDecoration:"none"}}> Open an account</a><br />
                    <a href="" style={{textDecoration:"none"}}>Fund Transfer</a><br />
                    <a href="" style={{textDecoration:"none"}}>60 day challenge</a><br />
                </div>
                </div>
         
            <div className="mt-5 text-muted" style={{fontSize:"14px"}}>
                <p>
                    ABC Financial Services Ltd.: Member of NSE & BSE. SEBI Registration No.: INZ000012345.
                    Depository services offered through ABC Securities Pvt. Ltd., CDSL Registration No.: IN-DP-123-2020.
                    Registered Office: 101 Business Park, M.G. Road, Andheri East, Mumbai – 400069,
                    Maharashtra, India.
                </p>

                <p>
                    For any complaints pertaining to securities broking, please write to
                    complaints@abcfinancial.com. For DP related queries, contact dp@abcfinancial.com.
                    Investors may also register complaints on the SEBI SCORES portal.
                </p>

                <p>
                    Investments in the securities market are subject to market risks.
                    Please read all related documents carefully before investing.
                    Past performance is not indicative of future results.
                </p>

                <p>
                    By accessing or using our services, you agree to comply with the
                    terms and conditions, privacy policy, and risk disclosure documents
                    available on our website.
                </p>
            </div>
        </div >
        </footer>

    );
}

export default Footer;
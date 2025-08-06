import React from 'react';
import '../styles/navbar.css';


const  Navbar = () => {
    return (
        <>
        <div className='navbar-container'>
            <div className='navbar-main'>
                <div className='nav-left'>
                    <img src='' alt='logo'/>
                    <a>Men</a>
                    <a>Women</a>
                    <a>Kids</a>
                    <a>Beauty</a>              

                </div>

                <div className='nav-right'>
                    <img src='' alt='cart'/>
                     <img src='' alt='cart'/>
                     <button>Login</button>                     
                </div>               
                   
            </div>

             <div className='navbar-mobile'>
                <i className="bi bi-x-circle icon-close"></i> 
            </div>

    </div>
            

        </>          
       
    )
}

export default Navbar;
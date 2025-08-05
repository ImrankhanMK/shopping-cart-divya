import React ,  { useRef }  from 'react';
import '../styles/navbar.css';



const  Navbar = () => {
    const navRef = useRef();
    const disRef = useRef();
    const menuRef = useRef();
     const toggleNavbar = () => {
        // navRef.current.style.toggle('navbar-main-visible');
         if (navRef.current.classList.contains('navbar-open')) {
      navRef.current.classList.remove('navbar-open');
    } else {
      navRef.current.classList.add('navbar-open');
    }
    disRef.current.style.display ="block";
    menuRef.current.style.left ="0";
    };
    return (
        <div className='navbar' ref={menuRef}>
        <div>
            <div className='navbar-main' ref={disRef}>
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
                     <button className='login-btn'>Login</button>
                     
                </div>
                
            </div>
        </div>
        <div>
            <i className="bi bi-three-dots-vertical navbar-menu-icon" ref={navRef} onClick={toggleNavbar} style={{ fontSize: '24px' }}></i>
        </div>
            
      
           
        </div>          
       
    )
}

export default Navbar;
import React,{useState,useRef} from 'react'
import './Navbar.css'
import logo from "../../assets/logo.jpg";
import underline from "../../assets/underline.png";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_icon from "../../assets/burger-menu.png"
import menu_close_icon from "../../assets/icons8-menu-48.png"
const Navbar = ()=>{
    const [menu,setMenu]= useState("home");
    const menuRef=useRef();
    const openMenu = ()=>{
        menuRef.current.style.right="0"; 
     }
     const closeMenu = ()=>{
        menuRef.current.style.right="-350px"; 
     }
    return(
        <div className='navbar'>
         <img src={logo} alt="" height="60px" width="70px"/>
         <img src={menu_icon} onClick={openMenu} alt='' className='nav-mob-open' height='30px' width="30px"/>
         <ul ref={menuRef} className='nav-menu'>
         <img  src={menu_close_icon} onClick={closeMenu} alt=" " className="nav-mob-close" height='30px' width="30px" /> 
            <li><AnchorLink className='anchor-link'  href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu=="home"?<img src={underline} alt="" height="15px" width='35px' />:<></>}</li>
            <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>setMenu("about")}>About Me</p></AnchorLink>{menu=="about"?<img src={underline} alt=""  height="15px" width='35px' />:<></>}</li>
            <li><AnchorLink className='anchor-link' offset={50} href='#expertise'><p onClick={()=>setMenu("expertise")}>Expertise</p></AnchorLink>{menu=="expertise"?<img src={underline} alt=""  height="15px" width='35px' />:<></>}</li>
            <li><AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={()=>setMenu("work")}>Portfolio</p></AnchorLink>{menu=="work"?<img src={underline} alt=""  height="15px" width='35px' />:<></>}</li>
            <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("Contact")}>Contact</p></AnchorLink>{menu=="contact"?<img src={underline} alt=""  height="15px" width='35px' />:<></>}</li>
         </ul>
         <div className="nav-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
        </div>
    )
}

export default Navbar;
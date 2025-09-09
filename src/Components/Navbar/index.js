import React from 'react';
import {Link} from 'react-router-dom';
import {NavbarSection,Logo,LogoText,Ullist,ListItem,anchor} from './style.js';

const Navbar=()=>{

  return (
     
        <NavbarSection>
            
            <div className="container">
                
                <Logo>
                    <LogoText>Ultra Profile</LogoText>
                </Logo>
          
                <Ullist>
                    <ListItem><Link to="/">Home</Link></ListItem>
                    <ListItem><anchor href="#">Work</anchor></ListItem>
                    <ListItem><anchor href="#">Portfolio</anchor></ListItem>
                    <ListItem><anchor href="#">Resume</anchor></ListItem>
                    <ListItem><anchor href="#">About</anchor></ListItem>
                    <ListItem><Link to="/contact">Contact</Link></ListItem>
                </Ullist>
                
            </div>
            
        </NavbarSection>
        
  );
}


export default Navbar;

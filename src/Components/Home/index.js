import React from 'react';


import {HomeSection,HomeInformation,HomeTitle,Homeinfo,Homedesc,Homespan,Homebutton} from './style.js';;

const Home=()=>{

  return (
   
        <HomeSection>
            <div className="container">
                <HomeInformation>
                    <HomeTitle>Hamza Nabil</HomeTitle>
                    <Homeinfo>Creative Director</Homeinfo>
                    <Homedesc>
                        Iam a professional <Homespan>UX Designer</Homespan> and Front-End Developer creating modern and resposive designs to Web and Mobile. Let us work together. Thank you. 
                    </Homedesc>
                    <Homebutton>Let's Begin</Homebutton>
                </HomeInformation>
            </div>
        </HomeSection>
        
  );
}


export default Home;

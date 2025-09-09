import React , {useState , useEffect}  from 'react';
import axios from 'axios'

import {SocialMedia,Social,SocialIcon,SocialPharagh,SocialSpan,SocialSpanInfo} from './style.js';
const SocailMedia=()=>{


        const [ social , setSocial ] = useState([])

    useEffect ( () => {
        axios.get('js/data.json').then( res => { 
          console.log(res.data.social)
          
          
          setSocial(res.data.social) } )
    } , [] )

    const SocialData = social.map( (data) => {
        return (
               <Social key={data.id} item={data.id}>
                <SocialIcon className={data.icon}></SocialIcon>
                <SocialPharagh>
                    <SocialSpan>{data.title}</SocialSpan>
                    <SocialSpanInfo>{data.body}</SocialSpanInfo>
                </SocialPharagh>
            </Social>
                
        )
    } )


  return (
   <SocialMedia>
            
      
  
       {SocialData}
        </SocialMedia>
        
  );
}


export default SocailMedia;

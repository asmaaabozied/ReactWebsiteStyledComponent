import React , {useState , useEffect}  from 'react';
import {Profileskills,ProfileSection,SkillSpanTitle,Profileh2,ProfilSpanTitle,Skillsh2,DivParent,Parentspan1,Parentspan2,Parentspan3,Profilelist,Profileitem,ProfileSpan,ProfileSpanWeb,Skills,Skillsdesc,Skillsbar,Skillsbartitle,Skillsbarpers} from './style.js';
import axios from 'axios'

const Profile=()=>{



      const [ langs , setLangs ] = useState([])

    useEffect ( () => {
        axios.get('js/data.json').then( res => { 
          console.log(res.data.langs)
          
          
          setLangs(res.data.langs) } )
    } , [] )

    const ProofileLang = langs.map( (Lang) => {
        return (
             <Skillsbar key={Lang.id}>
                        <Skillsbartitle>{Lang.name}</Skillsbartitle>
                        <Skillsbarpers>{Lang.percentage}</Skillsbarpers>
                        <DivParent>
                            <Parentspan1></Parentspan1>
                        </DivParent>
                    </Skillsbar>
                
        )
    } )
  return (
    <Profileskills>
            <div class="container">
                <ProfileSection>
                    <Profileh2><ProfilSpanTitle>My </ProfilSpanTitle>Profile</Profileh2>
                    <Profilelist>
                        <Profileitem>
                            <ProfileSpan>Name</ProfileSpan>
                            Hamza Nabil
                        </Profileitem>
                        <Profileitem>
                            <ProfileSpan>Birthday</ProfileSpan>
                            21/1/1996
                        </Profileitem>
                        <Profileitem>
                            <ProfileSpan>Address</ProfileSpan>
                            Ain shams
                        </Profileitem>
                        <Profileitem>
                            <ProfileSpan>Phone</ProfileSpan>
                            4444 5555 6666
                        </Profileitem>
                        <Profileitem>
                            <ProfileSpan>Email</ProfileSpan>
                            hamza@hamza.com
                        </Profileitem>
                        <Profileitem>
                            <ProfileSpan>Website</ProfileSpan>
                            <ProfileSpanWeb>www.google.com</ProfileSpanWeb>
                        </Profileitem>
                    </Profilelist>
                </ProfileSection>
                
                <Skills>
                    <Skillsh2>Some <SkillSpanTitle>skills</SkillSpanTitle></Skillsh2>
                    <Skillsdesc>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos praesentium blanditiis esse cupiditate, omnis similique.
                    </Skillsdesc>
                
                    {ProofileLang}
                 
                    
                
                </Skills>
                
            </div>
        </Profileskills>
  );
}


export default Profile;

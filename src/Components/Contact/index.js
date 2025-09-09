import React from 'react';
import Footer from './../Footer';
import {DropDiv,Droph2,Span,Form,DivInput,Sub,Textarea,Submit,EmailInput,InputText} from './style.js';
const Contact=()=>{

  return (
    <React.Fragment>
           <DropDiv>
            <div className="container">
                <Droph2><Span>Drop </Span>Me A line</Droph2>
                <Form action="">
                    <DivInput>
                        <InputText type="text" placeholder="Your Name"   />
                        <EmailInput type="email" placeholder="Your Email" />
                    </DivInput>
                    <Sub type="text" class="sub" placeholder="Your Subject" />
                    <br />
                    <Textarea cols="30" rows="10" placeholder="Your Message" ></Textarea>
                    <Submit type="submit" value="Send Message" />
                </Form>
            </div>
        </DropDiv>
<Footer />

        </React.Fragment>
  );
}


export default Contact;

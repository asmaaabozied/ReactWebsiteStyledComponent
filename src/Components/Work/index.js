import React, { Component } from 'react';
import {WorkSection,Worktitle,Span,Part,Icon,HTitle,Line,Paragh} from './style.js';
import { render } from '@testing-library/react';
import axios  from 'axios';
class Work extends Component
{

  state ={
    works :[]
  }

  componentDidMount(){

    axios.get('js/data.json').then(
      res=> {

        console.log(res.data.works)
        this.setState({
          works:res.data.works
        })
      }
    )
  }

render(){

   const {works}=this.state;

   const listitems=works.map( (work)=>{
return (

      <Part first={work.id} key={work.id}>
                    <Icon className={work.icon_name}></Icon>
                    <HTitle>{work.title}</HTitle>
                    <Line /> 
                    <Paragh>
                  {work.body}
                  
                  
                    </Paragh>
                </Part>

)

   })
  return (
    <WorkSection>
            <div className="container">
                <Worktitle><Span>My</Span> Work</Worktitle>
     {listitems}
                
            </div>
        </WorkSection>
        
  );
}
}

export default Work;

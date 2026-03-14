import React, { useState } from "react";

import {Cards_Data} from './2_Cards_Data';

const P2_List_App =()=>{

    const [people, setPeople] = useState(Cards_Data);

    const handleDelete=(id)=>{
        setPeople(people.filter((person)=>person.id!=id));
    }

return(
    <>
        <div className="OuterContainer">
            <h3>Project 2 - List App - {people.length} People</h3>
                <div className="cards">
                {people.map(({id, name, bio})=>{
                        return(
                            <artile key={id}>
                                <h2>{name}</h2>
                                <p>{bio}</p>
                                <button className="danger" onClick={()=>handleDelete(id)}>Remove</button>
                            </artile>
                        )
                    }
                )}
                    {/* {Cards_Data.map((card, index)=>{
                        return(
                            <article key={card.id}>
                                <h2>{card.name}</h2>
                                <p>{card.bio}</p>
                            </article>    
                        )
                    })}

                    {Cards_Data.map((card,index)=>(
                        <article key={card.id}>
                            <h2>{card.name}</h2>
                            <p>{card.bio}</p>
                        </article>
                    ))}

                    {Cards_Data.map((card, index)=>{
                        const {id, name, bio} = card;
                        return(
                            <article key={id}>
                                <h2>{name}</h2>
                                <p>{bio}</p>
                            </article>
                        )
                    })} */}

                    
                    {/* <article>
                        <h2>Ajit Kulkarni</h2>
                        <p>I am a Software Engineer staying in Pune.</p>
                    </article>
                    <article>
                        <h2>Monika Kulkarni</h2>
                        <p>I am a Pri-Primary School Teacher staying in Pune.</p>
                    </article>
                    <article>
                        <h2>Mohit Kulkarni</h2>
                        <p>I am a Student staying in Pune.</p>
                    </article>
                    <article>
                        <h2>Rohan Kulkarni</h2>
                        <p>I am a Student staying in Pune.</p>
                    </article> */}
                </div>
        </div>
    </>
)

}

export default P2_List_App;

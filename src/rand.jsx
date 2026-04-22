import { useState } from 'react';
import sData from './stickerData';
import './style.css';

function Memory() {

    const [data,setData]= useState(sData);
    const [score,setScore]=useState(0);
    const [bestScore,setBestScore]=useState(0);

    const handleClick=(id)=> {
        let tData=[...data];
        let t=tData.find((d)=> d.id==id);   //let t=tData.filter((d)=> d.id==id); returns array 
        if(t.isClicked==true) {             // then t[0].isClicked==true
            setScore(0);
            setBestScore(prev => Math.max(prev,score)); //score still uses previous value until re-render
            //setBestScore(Math.max(bestScore,score)); this also works but here bestScore is current bestScore during this render while prev is latest value. prev one recommended 
            setData(shuffleRandom(sData)); 
        } else {
            if(score+1==sData.length) {
                alert("🎉 You Win!");
            }
            const dat=data.map(d=>
                d.id==id?{...d,isClicked:true}:d
            );
            setData(prev=>shuffleRandom(dat));
            setScore(score+1);
        }
    };

    const shuffleRandom=(arr)=> {
        let tempD=[...arr];
        for(let i=tempD.length-1;i>0;i--) {
            let j=Math.floor(Math.random()*i);  //temp.push(tempD.splice(Math.floor(Math.random()*i),1));  will push array(from splice) to temp array so array array object
            [tempD[i],tempD[j]]=[tempD[j],tempD[i]];   //tempD[tempD.length]=undefined
        }
        return tempD;
    };

    return(
        <>
        <div className='header'>
            <div className='heading'>
                <h1>Memory Card Game</h1>
                <p>Click on each item only once. Let's see your memory.</p>
            </div>
            <div className='score'>
                <p>Score: {score}</p>
                <p>Best Score: {bestScore}</p>
            </div>
        </div>
        <div className='cards'>
            {data.map(d=>
                <Card key={d.id} id={d.id} url={d.url} isClicked={d.isClicked} handleClick={handleClick}/>
            )}
        </div>
        <div className='footer'>
            <p>Presented to you by Paramveer</p>
        </div>
        </>
    );
}

function Card({id,url,isClicked,handleClick}) {
    return(
        <>
        <button className='cardBtn' onClick={()=>handleClick(id)}>
            <img src={url} alt=''></img>
        </button>
        </>
    );
}

export default Memory;
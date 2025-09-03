import { useEffect, useState } from "react";

const ReelsList = (props)=>{
    const reels = props.reels || [];
    // on component mount
    useEffect(() => {
        console.log('reels page step 3', reels);
    }, []);

    const setReels = props.setReels || (() => {});
    console.log(setReels)

    const handleDeleteReel = (id)=>{
        console.log('Deleting reel with id:', id);

        const filteredReels = reels.filter(reel => reel.id != id)

        console.log('Reels after deletion:', filteredReels);
        setReels([...filteredReels]);
        // save reels into local storage
        localStorage.setItem('reels', JSON.stringify([...filteredReels]));
    }
    return <>
        
            <div>
                {
                    reels.map((reel)=>{
                        return (
                            <div key={reel.id}>
                                <h3>{reel.title}</h3>
                                <p>Published by: {reel.publisher}</p>
                                <p>Duration: {reel.duration}</p>
                                <button onClick={()=> handleDeleteReel(reel.id)}>Delete This Reel</button>
                            </div>
                        );
                    })
                }
            </div>
    </>

}


export default ReelsList;
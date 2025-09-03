
import React, { useState } from 'react'

export default function ReelAddForm({ reels, setReels }) {

    const [title, setTitle] = useState('');
    const [publisher, setPublisher] = useState('');
    const [duration, setDuration] = useState('');

    const handleAddReel = (e) => {
        e.preventDefault();
        // push them to reels state
        const reelsTemp = reels;
        reelsTemp.push(
            {
                id: reels.length + 1,
                title,
                publisher,
                duration
            }
        );
        setReels([...reelsTemp]);

        // save reels into local storage
        localStorage.setItem('reels', JSON.stringify([...reelsTemp]));
        // clear form
        setTitle('');
        setPublisher('');
        setDuration('');
    }

    return (
        <form>
            <input type="text" placeholder="Reel Name" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="text" placeholder="Publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} />
            <input type="text" placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} />
            <button
                onClick={handleAddReel}
                type="submit">Add Reel</button>
        </form>
    )
}

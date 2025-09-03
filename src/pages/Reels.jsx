import { useEffect, useState } from "react";
import ContactsList from "../components/contacts-list";
import ReelsList from "../components/reels-list";
import About from "./About";
import Hello from "./Hello";
import ReelAddForm from "../components/reels-add-form";


export default function Reels() {
    const [reels, setReels] = useState([]);

    // load reels from local storage
        useEffect(() => {

            const storedReels = localStorage.getItem('reels');
            if (storedReels) {
                const reelsData = JSON.parse(storedReels);
                setReels(reelsData);
            }
                
        },[])

    return (
        <>
            <ReelAddForm
                reels={reels}
                setReels={setReels}
            />
            <ReelsList
                reels={reels}
                setReels={setReels}
            />

        </>
    );
}
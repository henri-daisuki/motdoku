"use client";
import { useState } from 'react';

import ButtonClose from "@/src/components/ButtonClose";

export default function ModalWin() {
    const [isClosed, setIsClosed] = useState(false);

    return (
        <>
        {!isClosed && 
            <div role="dialog" id="modal-win" aria-labelledby="modal-win" aria-modal="true" className="fixed top-[50%] left-[50%] w-[45%] h-[80%] translate-x-[-50%] translate-y-[-50%] bg-white">
                <h2 className="text-black">You Won</h2>
                <ButtonClose onClose={() => setIsClosed(true)} />
            </div>
        }
        </>
    )
}
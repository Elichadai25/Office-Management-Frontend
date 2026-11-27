import React from 'react'

function LibraryButton({ buttonLabel, buttonAction }) {
    // let count =0;
    // function incrementNumber(){
    //     count = count+1;
    //     console.log("This is the increment value "+count)
    // }
    return (
        <div>
            <div>
                <button onClick={buttonAction}>{buttonLabel}</button>
            </div>
        </div>
    )
}
export default LibraryButton
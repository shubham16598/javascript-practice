function debounce(callback) {
     let timer = null;
     return ()=>{
        clearTimeout(timer);
        timer = setTimeout(() => {
            callback();
        }, 3000);
     }
}

function debounceSearch(){
    console.log("Search");
}

debounceCall = debounce(debounceSearch);
debounceCall();
debounceCall();
debounceCall();
debounceCall();
debounceCall();
debounceCall();
debounceCall();

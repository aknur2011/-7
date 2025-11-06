// let cont = 0
// setInterval(() => {
//    cont++
//    document.getElementById('timer').innerHTML =cont
//     if (cont >=3)
//         document.getElementById('timer').style.background ='green' 
//     if (cont >=5)
//         document.getElementById('timer').style.background ='gold'
//     if (cont >=10)
//         document.getElementById('timer').style.background ='red'  
// }, 1000);
// let count =0
// let timer = null;
// const startCount=()=>{
//     setInterval(() => {
//         count++
//         sum.innerHTML =count
//     },1000);

// }
let count = 0;
        let timer = null;

        function startCount() {
            if (timer === null) { // чтобы не запускалось дважды
                timer = setInterval(() => {
                    count++;
                    document.getElementById("sum").innerText = count;
                }, 500);
            }
        }

        function stopCount() {
            clearInterval(timer);
            timer = null;
        }

        function clearCount() {
            clearInterval(timer);
            timer = null;
            count = 0;
            document.getElementById("sum").innerText = count;
        }


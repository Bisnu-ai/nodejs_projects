import readline from "readline";

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})


const todos=[];


const show=()=>{
    console.log("\n1.Add a Task");
    console.log("2.View Tasks");
    console.log("3.exit");
    rl.question("Chose An Option: ",handleOption)
    
}
const handleOption=(Option)=>{
    if (Option=="1") {
        rl.question("enter the task: ",(task)=>{
            todos.push(task);
console.log("task added: ",showList());

            show()
        })
    }else if(Option=="2"){
        if (todos.length==0) {
            console.log("your list is empty!");
            show()
            
        }else{

            console.log("Your lists are: ");
            
                todos.forEach((task,index)=>{
                    console.log(`${index+1}. ${task}`);
                    
                })
            show()
        }
    }else if(Option=="3"){
       console.log("Good Bye");
       rl.close();
    }else{
        console.log("enter a valid option")
    }
}


const showList=()=>{
    todos.map((e)=>{
console.log(e);

    })
}

show();

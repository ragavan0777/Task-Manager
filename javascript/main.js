const api = "https://jsonplaceholder.typicode.com/todos";

const inputText = document.getElementById("input-field");
const addbutton = document.getElementById("addbutton");
const listgroup = document.getElementById("list-id");

//  Create Buttons
const editbutton = () => {
    const Edit = document.createElement("button");
    Edit.textContent = "Update";
    Edit.className = "edit-button-btn";
    return Edit.outerHTML;
};
const deletebutton = () => {
    const Delete = document.createElement("button");
    Delete.textContent = "Delete";
    Delete.className = "delete-button-btn";
    return Delete.outerHTML;
};
        //------ A Container Holds all buttons and texts------- //
const addList = (text,id=null) => {
    const container = document.createElement("div");
    container.className = "merge-li-and-buttons";
    container.innerHTML = `
        <div class="checkbox-class"><input type="checkbox" class="checkbox"></div>
        <li>${text}</li>
        <div class="edit-and-delete">
            <div class="edit-button">${editbutton()}</div>
            <div class="delete-button">${deletebutton()}</div>
        </div>
    `;
    listgroup.prepend(container);

      //------Checkbox Event -----//
    const checkbox = container.querySelector(".checkbox");
    CheckboxEvent(checkbox, container);

    //----------------Delete Event--------------//
    const deletebtn = container.querySelector(".delete-button-btn");//
const deleteEvent = () =>{
    deletebtn.addEventListener("click",() =>
    {
        if(id){
                 deleteTaskFromAPI(container,id);
                 console.log(`Task  ${id}  Deleted Successfully...`);
               }
        else   {
                 container.remove();
                  console.log(`Task ${id} Deleted Successfully...`);
                }  
     })

}

deleteEvent()

    //----------------Edit Event--------------//
 const editBtn = container.querySelector(".edit-button-btn");
 const editEvent = () => {
    editBtn.addEventListener("click", () => {
        if (id) {
            updateTaskInAPI(container, id);
        } else {
            // Local (no API ID)
            const liElement = container.querySelector("li");
            const oldText = liElement.textContent;
            const newText = prompt(" Edit your task:", oldText);
            if (newText && newText.trim() !== "") {
                liElement.textContent = newText.trim();
           console.log(" Local task updated:", {
             title: newText.trim(),
             completed: false,
             id: Math.floor(Math.random() * 500)
});

            
            }
        }
    });
}

editEvent()
};

//  Create Checkbox Event
const CheckboxEvent = (checkbox, parentDiv) => {
    checkbox.addEventListener("change", (e) => {
        if (checkbox.checked) {
            parentDiv.classList.add("completed");
            console.log(`Task is Marked As Completed....`);
        } else {
            parentDiv.classList.remove("completed");
            console.log(`Task is Unmarked As Incomplete...`);
        }
    });
};

        /*----------------------------------
         ADD-task  To API Then Show in UI
          ----------------------------------*/

          
const Addbutton = () =>{
addbutton.addEventListener("click", async function() {
    const text = inputText.value.trim();
    if (!text) {
        alert("Please enter a valid text");
        return;
    }
    await ADDTasktoAPI(text)
    })
}
Addbutton()


    // Send new task to API using POST
    async function ADDTasktoAPI(text) {
try{
    
    const response=
     await fetch(api, 
        {
        method: "POST",//send new data
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: text,
            completed: false, 
            id:201,
        })
    })
        if (!response.ok) {
            throw new Error("Failed to save task to API");
        }
        const data = await response.json();
    
        console.log("Task saved to API:", data);//to show in console for js
        addList(data.title);//to show in UI 
    }
       
    catch(error) 
    {
        console.error("Error:", error);
       listgroup.innerHTML= `<h2 class="message-class">Failed to load task,Try Again</h2>`;
        alert("Could not save the task. Please try again.");
    }
    finally
    {
         inputText.value = "";
    }
}

          //------------------------------------//
          //       DELETE METHOD FUNCTION       //
          //------------------------------------//
             
 async function deleteTaskFromAPI(maindiv,Idnum)
{
    try{
const response = await fetch(`${api}/${Idnum}`,
    {
      method : "DELETE",//send DELETE request
    })

    if(!response.ok)
    {
        throw new Error ("Failed  To Delete Task");
    }
    maindiv.remove();
    }

    catch(err){
        console.error(err.message ,`Try Again`);
    }
}
         //------------------------------------//
         //       UPDATE METHOD FUNCTION       //
         //------------------------------------//

async function updateTaskInAPI(mergeDiv, taskId) {
    try {
        const liElement = mergeDiv.querySelector("li");
        const oldText = liElement.textContent;

        // Ask user for new text
        const newText = prompt(" Edit your task:", oldText);
        if (!newText || newText.trim() === "") {
            alert("Task text cannot be empty.");
            return;
        }

        // Send PATCH request
        const response = await fetch(`${api}/${taskId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newText.trim()
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to update task: ${response.status}`);
        }

        const data = await response.json();

        // Update the text in UI
        liElement.textContent = data.title || newText;
        console.log(` Task ${taskId} updated:`, data);

    } catch (error) {
        console.error(" Update Error:", error);
        alert("Could not update the task. Please try again.");
    }
}

// Fetch from API  
async function RandomFetch() {
//listgroup.innerHTML = `<h2 class="message-class">Fetching data...</h2>`;

 try{   
const response = await fetch(api)
        if (!response.ok)
            { 
                throw new Error("Can't fetch data, try again.");
            }
        const data = await  response.json();
        console.log("Data Fetched Successfully,Showed To UI");

        const shuffle = data.sort(() => 0.5 - Math.random());
        const randompick =  shuffle.slice(0, 5);

        randompick.forEach((prop => 
            addList(prop.title,prop.id)));
            const checkboxes = document.querySelectorAll(".checkbox");
            checkboxes.forEach((checkbox) => {
            const parentDiv = checkbox.closest(".merge-li-and-buttons");

                CheckboxEvent(checkbox, parentDiv);
            });
        }
    

    catch(error)
     {console.log(error.message);}
}
RandomFetch()



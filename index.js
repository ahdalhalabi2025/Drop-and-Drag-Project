    let inp = document.getElementById("inp");
    inp.style.boxShadow
    let add = document.getElementById("add");
    let box = document.querySelectorAll(".box")
    // عملنا متغير اسمه عهد قيمتو فاضيه
    //  عشان لما انشاء عنصر واسحبو على بوكس تاني
    //اخلي قميه البوكس تساوي قيمه الي سحبتهامن البوكس الاول الي فيه العناصر
    let ahd = null ;



    // هان لما تضغط على الزر 
    // لكن عندي شرط ازا كانت المدخل مش فاضيه بدي تحطلي العنصر الي حطيتو في مدخب في البوكس الاول
    // draggable="true"
    // وظيفتها هي المسؤوله عن خاصيه السحب والاضافه
    add.onclick=function()
    {
        
        if(inp.value != '')
        {
            box[0].innerHTML +=
            `
                <p class="item" draggable="true">${inp.value}</p>
            `
            inp.value='';
        }
        draganddrop();
    }


    //  هان عرفنا كل ال فقرات ب متغير
    //  عملنا لوب عليهم لانهم اكتر من عنصر
    // عملنا حدث عليهم الي هوا 
    //  4 سحب 
    // 1 اضافه
    function draganddrop()
    {

        let items = document.querySelectorAll(".item");
        items.forEach(function(item){
            
            item.addEventListener("dragstart",function()
            {
                ahd=item;
                this.style.opacity="0.5"
            })

            item.addEventListener("dragend",function()
            {
                ahd=null;
                this.style.opacity="1"
            })


            box.forEach(function(box){
                
                box.addEventListener("dragover",function(x){
                    x.preventDefault();
                    box.style.backgroundColor="green";
                    box.style.boxShadow="0px 0px 10px 10px green";
                })
                box.addEventListener("dragleave",function(){
                    box.style.backgroundColor="rgb(185, 123, 42)";
                    box.style.boxShadow="0px 0px 10px 10px rgb(185, 123, 42)";
                })
                box.addEventListener("drop",function(){
                    // 
                    box.append(ahd)
                    box.style.backgroundColor="rgb(185, 123, 42)";
                    box.style.boxShadow="0px 0px 10px 10px rgb(185, 123, 42)";
                })
            })
    

    })
    }
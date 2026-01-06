

function onDragStart(event) {
    event.dataTransfer.setData('text/plain', event.target.id);
}

function onDragOver(event) {
    event.preventDefault();
}

var tbl_arr = [];
var textarea =document.getElementById("textarea");

function onDrop(event) {
    const id = event.dataTransfer.getData('text');
    if (tbl_arr.indexOf(id) === -1) {
        tbl_arr.push(id);
        console.log(id);
        console.log(tbl_arr);
        pass_table(id);
        event.dataTransfer.clearData();
    }

    from_line="\n \t FROM ";
    console.log(from_line);
    for(let i=0;i<tbl_arr.length;i++)
    {
      from_line+=tbl_arr[i];
      if(i!=tbl_arr.length-1)
      {
        from_line+=', ';
      }
    }
    from_line+=";";
    textarea.value="\t SELECT "
    textarea.value+="\t "+from_line;
}

function create_infoTable(response,tb_name){
  console.log("inside fun");
  console.log(response)
  console.log("PRIMARY KEY:",response.primary_key);
  console.log("FOREIGN KEY:",response.foreign_keys);
  //=========================================== Create a table element===========================================================
  var table = document.createElement("table");
  table.className += "table";

  //---------------- Create table row tr element of a table----- HEADING---------------------------

  var tr = table.insertRow(-1);
  // 1st column heading for checkbox
  var checkbox = document.createElement('input');
  checkbox.type = "checkbox";
  checkbox.name = "select_all_checkbox";
  checkbox.value = "select_all_checkbox";
  checkbox.id = "select_all_checkbox";
  var theader = document.createElement("th");

  theader.appendChild(checkbox);
  tr.appendChild(theader);

  tbl_heading = ['keys','column_name', 'data_type']
  for (let i = 0; i < tbl_heading.length; i++) {
      var theader = document.createElement("th");
      theader.innerHTML = tbl_heading[i];
      tr.appendChild(theader);
  }

  // --------------------------------Adding the DATA to the table --------------------------------------     
  for (let i = 0; i < response.data.length; i++) {
      //------------- Create a new row-------------
      trow = table.insertRow(-1);

      // cell for checkbox
      var cell = trow.insertCell(-1);
      var checkbox = document.createElement('input');
      checkbox.type = "checkbox";
      checkbox.name = "dynamic_checkbox";
      checkbox.value = response.data[i][0];
      checkbox.className = "checkbox";
      checkbox.id = response.data[i][0];                
      cell.appendChild(checkbox);

      // cell for key image
      var cell = trow.insertCell(-1);                          

      // primary key
      if (response.primary_key==response.data[i][0]){
        var img = document.createElement('img');
        img.src ="static/Images/primary_key.jpg ";
        img.width=25;
        img.height=25;
        cell.appendChild(img);                  
      }  
      else{
        // foreign key
        for (let j=0; j<response.foreign_keys.length; j++){                     
          if((response.foreign_keys[j])[1]==response.data[i][0]){                     
            
            var a_tag = document.createElement("A");
            a_tag.className = "tooltip_";

            var img = document.createElement('img');
            // img.title="    Table Name : "+ (response.foreign_keys[j])[2] + "\nColumn Name : "+ (response.foreign_keys[j])[3] ;
            img.src ="static/Images/foreign_key.png ";
            img.width=10;
            img.height=10;
            a_tag.appendChild(img)

            var span = document.createElement("SPAN");
            var text = document.createTextNode("Table Name : " + (response.foreign_keys[j])[2] + " | " + "Column Name : "+ (response.foreign_keys[j])[3] );                      
            span.appendChild(text);
            a_tag.appendChild(span);
            
            cell.appendChild(a_tag);
            break;
          }
          
        }
      }              
                     

      // cell for column name
      var cell = trow.insertCell(-1);
      cell.innerHTML = response.data[i][0];
      // cell for data type
      var cell = trow.insertCell(-1);
      cell.innerHTML = response.data[i][1];
  }

  // -----------------------append everything in workspace---------------------------z- drop zone (workspace)
  z = document.getElementById("tbl_container");

  var node = document.createElement("DIV");                 // Create a <div> node for indivisual table
  node.className += "tbl_expanded";


  var close_button = document.createElement('BUTTON');
  var text = document.createTextNode("X");
  close_button.appendChild(text);                          // appending text to button             
  close_button.id = "close_btn";
  close_button.className = "btn btn-danger";
  node.appendChild(close_button);
  close_button_functionality(close_button,tb_name);

  var textnode = document.createTextNode(tb_name);         // Create a text node-for table name
  node.appendChild(textnode);
  node.appendChild(table);
  z.appendChild(node);

}

function close_button_functionality(close_button,tb_name){
  close_button.addEventListener('click', function () {
    this.parentNode.parentNode.removeChild(this.parentNode);
    const index = tbl_arr.indexOf(tb_name);
    if (index > -1) {
      tbl_arr.splice(index, 1);
    }
    console.log(tbl_arr);
    textarea.value="\t SELECT \n \t FROM";

})

}

// -----------------------------------------------------------create info table on workspace--------------------------------------------------------
function pass_table(tb_name) {
    jQuery.ajax({
        url: "/Somefunction/",
        type: 'GET',
        data: {
            table_expand: tbl_arr
        },
        success: function (response,) {

            console.log("successssssssssssss");    
            create_infoTable(response,tb_name);
            console.log(response+"-------");
            

            console.log("PRIMARY KEY:",response.primary_key);
            console.log("FOREIGN KEY:",response.foreign_keys);
            // console.log("response:",response);
            // for(let i=0;i<response.data.length;i++){
            //     console.log(response.data[i]);
            //     console.log(response.data[i][0],response.data[i][1]);
            // }

            // //=========================================== Create a table element===========================================================
            // var table = document.createElement("table");
            // table.className += "table";

            // //---------------- Create table row tr element of a table----- HEADING---------------------------

            // var tr = table.insertRow(-1);
            // // 1st column heading for checkbox
            // var checkbox = document.createElement('input');
            // checkbox.type = "checkbox";
            // checkbox.name = "select_all_checkbox";
            // checkbox.value = "select_all_checkbox";
            // checkbox.id = "select_all_checkbox";
            // var theader = document.createElement("th");

            // theader.appendChild(checkbox);
            // tr.appendChild(theader);

            // tbl_heading = ['keys','column_name', 'data_type']
            // for (let i = 0; i < tbl_heading.length; i++) {
            //     var theader = document.createElement("th");
            //     theader.innerHTML = tbl_heading[i];
            //     tr.appendChild(theader);
            // }

            // // --------------------------------Adding the DATA to the table --------------------------------------     
            // for (let i = 0; i < response.data.length; i++) {
            //     //------------- Create a new row-------------
            //     trow = table.insertRow(-1);

            //     // cell for checkbox
            //     var cell = trow.insertCell(-1);
            //     var checkbox = document.createElement('input');
            //     checkbox.type = "checkbox";
            //     checkbox.name = "dynamic_checkbox";
            //     checkbox.value = response.data[i][0];
            //     checkbox.className = "checkbox";
            //     checkbox.id = response.data[i][0];                
            //     cell.appendChild(checkbox);

            //     // cell for key image
            //     var cell = trow.insertCell(-1);                          

            //     // primary key
            //     if (response.primary_key==response.data[i][0]){
            //       var img = document.createElement('img');
            //       img.src ="static/Images/primary_key.jpg ";
            //       img.width=25;
            //       img.height=25;
            //       cell.appendChild(img);                  
            //     }  
            //     else{
            //       // foreign key
            //       for (let j=0; j<response.foreign_keys.length; j++){                     
            //         if((response.foreign_keys[j])[1]==response.data[i][0]){                     
                      
            //           var a_tag = document.createElement("A");
            //           a_tag.className = "tooltip_";

            //           var img = document.createElement('img');
            //           // img.title="    Table Name : "+ (response.foreign_keys[j])[2] + "\nColumn Name : "+ (response.foreign_keys[j])[3] ;
            //           img.src ="static/Images/foreign_key.png ";
            //           img.width=10;
            //           img.height=10;
            //           a_tag.appendChild(img)

            //           var span = document.createElement("SPAN");
            //           var text = document.createTextNode("Table Name : " + (response.foreign_keys[j])[2] + " | " + "Column Name : "+ (response.foreign_keys[j])[3] );                      
            //           span.appendChild(text);
            //           a_tag.appendChild(span);
                      
            //           cell.appendChild(a_tag);
            //           break;
            //         }
                    
            //       }
            //     }              
                               

            //     // cell for column name
            //     var cell = trow.insertCell(-1);
            //     cell.innerHTML = response.data[i][0];
            //     // cell for data type
            //     var cell = trow.insertCell(-1);
            //     cell.innerHTML = response.data[i][1];
            // }

            // // -----------------------append everything in workspace---------------------------z- drop zone (workspace)
            // z = document.getElementById("tbl_container");

            // var node = document.createElement("DIV");                 // Create a <div> node for indivisual table
            // node.className += "tbl_expanded";
        

            // var close_button = document.createElement('BUTTON');
            // var text = document.createTextNode("X");
            // close_button.appendChild(text);                          // appending text to button             
            // close_button.id = "close_btn";
            // close_button.className = "btn btn-danger";
            // node.appendChild(close_button);

            // var textnode = document.createTextNode(tb_name);         // Create a text node-for table name
            // node.appendChild(textnode);
            // node.appendChild(table);
            // z.appendChild(node);

            // -------------------------------CLOSE table function  ---------------------------
            // close_button.addEventListener('click', function () {
            //     this.parentNode.parentNode.removeChild(this.parentNode);
            //     const index = tbl_arr.indexOf(tb_name);
            //     if (index > -1) {
            //       tbl_arr.splice(index, 1);
            //     }
            //     console.log(tbl_arr);
            //     textarea.value="\t SELECT \n \t FROM";

            // })

            // ---------------------select all checkbox----------------------
            var checkbox_all = document.getElementById("select_all_checkbox");
            checkbox_all.onclick = function () { select_all(checkbox_all) };
            var individual_checkbox = document.getElementsByName("dynamic_checkbox");
            for(let i=0;i<individual_checkbox.length;i++)
            {                
              individual_checkbox[i].onclick = function(){check_fields(individual_checkbox[i],individual_checkbox.length)};
            }
        },
        error: function (response) {
        }
    })

}

var checked_fields=[]

// for select all checkboxes --> query
function select_all(id)
{
  var checkbox = document.getElementsByName("dynamic_checkbox"); 
  checked_fields=[];
  for(var i=0, n=checkbox.length; i<n;i++)
  {
    if(id.checked == true)
    {
      checkbox[i].checked= true;
      select_line="\t SELECT * ";
      checked_fields.push(checkbox[i].id);      
    }
    else
    {
      checkbox[i].checked= false;
      select_line="\t SELECT  ";
    }

    textarea.value = select_line;
    textarea.value+= from_line;
  }
  
}


// -----------------indivisual checkboxes----------------------------------------

function check_fields(checkbox,n)
{
  var checkbox_all = document.getElementById("select_all_checkbox");
  if(checkbox.checked==true)
  {
    checked_fields.push(checkbox.id);
        
  }else
  {
    checkbox_all.checked=false;
    let index = checked_fields.indexOf(checkbox.id);
    if(index > -1)
    {
        checked_fields.splice(index,1);
    }
  }

  if(checked_fields.length == n)
  {
      checkbox_all.checked=true;
      select_line= "\t SELECT *";
  }
  else
  {
    select_line='\t SELECT ';
    for(let i=0;i<checked_fields.length;i++)
    {
      select_line+=checked_fields[i];
      if(i!=checked_fields.length-1)
        {
          select_line+=', ';
        }
    }  
  }
  textarea.value=select_line;
  textarea.value+=from_line;    
}


// ----------------------------------------------------------------SQL query to backend--------------------------------------------------------------------------
function run_query()
{
  jQuery.ajax({
    url: "/run_query/",
    type: 'GET',
    data:{
      "query":textarea.value,
    },
    success: function (response) {
      console.log("response:",response);
        for(let i=0;i<response.data.length;i++){
            console.log(response.data[i]);
            console.log(response.data[i][0],response.data[i][1]);
        }

        //=========================================== Create a data table ===========================================================
        var table = document.createElement("table");
        table.className += "table";
        //---------------- Create table row tr element of a table----- HEADING---------------------------
        var tr = table.insertRow(-1);
        console.log(response.data[1].length);
       
        tbl_heading = ['column_name', 'data_type']
        for (let i = 0; i < response.data[1].length; i++) {
            var theader = document.createElement("th");
            theader.innerHTML = checked_fields[i];
            tr.appendChild(theader);
        }

        // --------------------------------Adding the DATA to the table --------------------------------------     
        for (let i = 0; i < response.data.length; i++) {
            //------------- Create a new row-------------
            trow = table.insertRow(-1);
            for (let j = 0; j < response.data[i].length; j++) {
                var cell = trow.insertCell(-1);
                cell.innerHTML = response.data[i][j];
            }
        }
        var area=document.getElementById("table_data_print_area");
        console.log(area.childElementCount);
        
        area.removeChild(area.childNodes[0]);
        console.log(area.childElementCount);
        
        if (area.childElementCount===0){            
            area.appendChild(table);
        }
        else{
            console.log(area.childNodes[0]);
            area.removeChild(area.childNodes[0]);
            area.appendChild(table);
        }  
    },
    failure: function () {
      alert("failure");
    }
  });
}


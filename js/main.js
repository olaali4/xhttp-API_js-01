
(function getApi(){
    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange = function(){
        if(this.readyState==4 && this.status==200){
            var responseText = this.responseText; //string
            var result = JSON.parse(responseText); //string To JSON 
            var ali = result.data.recipes;
            var myText ="";
        for(var i=0;i<ali.length;i++){
                                var cartoona = `
                                <div class="col-md-4 text-center mb-5">
                                <img src="${ali[i].image_url}" class='w-100' style= height:350px>
                                <h5>${ali[i].title}</h5>
                                <h6>${ali[i].publisher}</h6>
                                <h6>${ali[i].id}</h6>
                                </div>
                                `;
                                myText += cartoona; 
                }
            document.querySelector(".test").innerHTML = myText
        }
    }
    xhttp.open("GET","https://forkify-api.jonas.io/api/v2/recipes?search=pizza", true);
    xhttp.send(); 
})();



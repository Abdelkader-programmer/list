
function information(){
    $('#Info').toggle(250)
    plays()
}

function plays(){
    $('#clickedPtn').toggleClass('rotated');
    $('#music')[0].play();
}

function ptn1(){
    $('#liste2').css('borderBottom','2px solid black')
    $('#liste2').css('transform','translateY(5px)')
}
function ptn2(){
    $('#liste2').css('borderBottom','10px solid black')
    $('#liste2').css('transform','translateY(0px)')
}
$('#liste2').click(function(){
    $('#music2')[0].play();
    insert2()
})

$('#clothBox').click(function(){
    $('#inp1').toggle(250)
    $('#music3')[0].play();
})



let text = $('#inp1').val();
let cont2 =$('#cont2');
let array = [] ;

if(localStorage.getItem('list')){
    array = JSON.parse(localStorage.getItem('list'))
    insert()
}

function insert2(){
    var list = {
        cont : $('#inp1').val(),
    }
    array.push(list);

    localStorage.setItem('list' , JSON.stringify(array))

    if($('#inp1').val() == ''){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }

    insert()
}

function insert(){
    container = ''

    for (var i = 0 ; i < array.length ; i++){
        container += `
                        <div class="w-full h-[50px] cursor-pointer p-2 text-2xl rounded-xl text-center text-black bg-white mt-2 text-wrap flex justify-between" id="cell">
                            <p>${array[i].cont}</p>
                            <button id="deleted" onclick="del(${i})"><i class="fa-solid fa-trash w-[20px] h-[20px] bg-red-600 p-2 rounded-xl text-white"></i></button>
                        </div>`
    }
    cont2.html(container);
}

function del(index){
    array.splice(index, 1)
    localStorage.setItem('list' , JSON.stringify(array))
    insert()
}

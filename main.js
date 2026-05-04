// get total  طلعلي سعر وضرائب وأعلانات وترجع تخصم وطلعلي توتل
// creat product بس دخل المنتج واكتب creat اقدر اعمل منتج جديد
// saveblocalstorage احفظ تامنتج
// clear inputs بس نكتب المنتجات واكتب creat معش يظهر معلومات
// read نقرأ بيانات
// count بس بدي اضغط ع creat يطبلي 1000 منتج 
// delete امسح المنتج 
// update عدل المنتجات
// serach ابحث عن المنتجات 
//clean data البيانات يلي بدخلا ياها نظيفة 

let title=document.getElementById('title');
let price= document.getElementById('price');
let toxes= document.getElementById('toxes');
let ads= document.getElementById('ads');
let discount=document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category= document.getElementById('category');
let sumbit = document.getElementById('sumbit');
let mood = 'create';
let tmp;
//console.log( title, price, toxes, ads, discount, total , count, category,sumbit)

// get total
function getTotal(){

if(price.value!=''){
    let result =( +price.value + +toxes.value + +ads.value )
     - +discount.value;
    total.innerHTML= result;
    total.style.background='green';
}
else{
    total.innerHTML='';
    total.style.background='red';
}

}
// creat product
let dataPro;
if(localStorage.product !=null){
    dataPro=JSON.parse(localStorage.product)
}
else{
    dataPro=[];
}
 
sumbit.onclick = function(){
    let newPro={
        title: title.value.toLowerCase() ,
        price:price.value,
        toxes: toxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count: count.value,
        category:category.value .toLowerCase(),
    }
    // count
    if(title.value !='' && price.value != '' && newPro.count<100){

    
    if(mood==='create'){
if(newPro.count>1){
    for(let i=0; i<newPro.count; i++){
        dataPro.push(newPro)
    }
}
else{
    dataPro.push(newPro);

}
    }

else{
    dataPro[   tmp ]= newPro;
    mood='create';
    sumbit.innerHTML='create'
    count.style.display='block'
}
clearData();

    }

    //save
    localStorage.setItem('product', JSON.stringify(dataPro))
showData();

}
//clear inputs نفضي البيانات
function clearData(){
title.value='';
price.value='';
toxes.value='';
ads.value='';
discount.value='';
total.innerHTML='';
count.value='';
category.value='';

}
// read
function showData(){
    getTotal();
let table='';
for( let i=0;i<dataPro.length;i++){
    table +=`
    <tr>
    <td>${i + 1}</td>
<td>${dataPro[i].title}</td>
<td>${ dataPro[i].price}</td>
<td>${dataPro[i].toxes}</td>
<td>${dataPro[i].ads}</td>
<td>${ dataPro[i].discount}</td>
<td>${dataPro[i].count}</td>
<td>${dataPro[i].category}</td>
<td><button onclick=" updateData(${i})" id="updata"> updata</button></td>
<td> <button id="delete" onclick="deleteData(${i})" >delete</button></td>

    </tr>
    
    `
}


document.getElementById('tbody').innerHTML=table;
let btnDelete=document.getElementById('deleteAll');
if(dataPro.length>0){
btnDelete.innerHTML=`
<button onclick=" deleteAll()"> DeleteAll(${dataPro.length})</button>
`
}
else{
    btnDelete.innerHTML='';
}
}
showData();
//delete
function deleteData(i){

    dataPro.splice(i,1);
    localStorage.product=JSON.stringify(dataPro);
    showData()
}
function deleteAll(){
    localStorage.clear();
    dataPro.splice(0);
    showData()
}
// updata
function updateData(i){
    title.value=dataPro[i].title;
    price.value= dataPro[i].price;
    toxes.value= dataPro[i].toxes;
    ads.value=dataPro[i].ads;
    discount.value= dataPro[i].discount;
    getTotal();
    count.style.display='none'
    category.value=dataPro[i].category
sumbit.innerHTML='Updata'
mood='update'
tmp = i ;
scroll({
    top:0,
    behavior:'smooth',
})
}
// search
let searchMood = 'title';
function getSearchMood(id){
let search =document.getElementById('search')

if(id=="searchTitle"){
    searchMood='title';
    search.placeholder='search By Title'

}
else{
    searchMood='catogray';
    search.placeholder='search By Catogry '

}
search.focus();
search.value='';
showData();
}

function searchData(value){
let table='';
if(  searchMood =='title' ){
for( let i=0; i<dataPro.length;i++) {
if( dataPro[i].title.includes(value.toLowerCase())){
table +=`
     <tr>
    <td>${i}</td>
<td>${dataPro[i].title}</td>
<td>${ dataPro[i].price}</td>
<td>${dataPro[i].toxes}</td>
<td>${dataPro[i].ads}</td>
<td>${ dataPro[i].discount}</td>
<td>${dataPro[i].count}</td>
<td>${dataPro[i].category}</td>
<td><button onclick=" updateData(${i})" id="updata"> updata</button></td>
<td> <button id="delete" onclick="deleteData(${i})" >delete</button></td>

    </tr>
    
    `
}

}
}
else{
for( let i=0; i<dataPro.length;i++) {
if( dataPro[i].category.includes(value.toLowerCase())){
table +=`
     <tr>
    <td>${i}</td>
<td>${dataPro[i].title}</td>
<td>${ dataPro[i].price}</td>
<td>${dataPro[i].toxes}</td>
<td>${dataPro[i].ads}</td>
<td>${ dataPro[i].discount}</td>
<td>${dataPro[i].count}</td>
<td>${dataPro[i].category}</td>
<td><button onclick=" updateData(${i})" id="updata"> updata</button></td>
<td> <button id="delete" onclick="deleteData(${i})" >delete</button></td>

    </tr>
    
    `
}

}
}



document.getElementById('tbody').innerHTML=table;

}
//clean data
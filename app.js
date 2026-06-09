function viewProduct(id){
location.hash = `#product/${id}`;
}

window.addEventListener("hashchange", router);

window.addEventListener("load", router);
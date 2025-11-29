// let final_product={};
async function product_builder(product, problem_obj={}, nonce = "") {
    let token = sessionStorage.getItem('authToken');
    let price = 0;
    final_product = 
    await verifyToken(token).then(token_verification_result=>{

    // console.log('tester is the result',token_verification_result);
    nonce = "cnon:card-nonce-ok";
    nonce = {"valid-token":token_verification_result['valid-token']}
    email = token_verification_result.email;


    if (product == 'visions') {
        if(!Math.abs(((7.99 * (creditsInput.value)).toFixed(2)))){
            price = 7.99;
            creditsInput.value =1;
        }else{
            price =  Math.abs(((7.99 * (creditsInput.value)).toFixed(2)));
        }
        product = {
            "product": 'visions',
            "credits-quantity-requested": creditsInput.value,
            "email": email,
            "nonce": nonce,
            "price": String(price)
        }
    }

    if (product == 'manifestor-30') {
        product = {
            "product": 'manifestor-30',
            "credits-quantity-requested": 30,
            "email": email,
            "nonce": nonce,
            "price": "16.99"
        }
    }
    if (product == 'manifestor-365') {
        product = {
            "product": 'manifestor-365',
            "credits-quantity-requested": 365,
            "email": email,
            "nonce": nonce,
            "price": "186.89"
        }
    }
    if (product == 'analysis') {
        product = {
            "product": 'problem-analysis',
            "credits-quantity-requested": 1,
            "owner": email,
            "nonce": nonce,
            "price": "799.99",
            ...problem_obj,
        }
    }


// console.log("this is the product ", product)
    final_payment(product);
    return product;

})
}

function final_payment(pre_final_product) {
    // console.log("inside the product dialog", pre_final_product)
    const total_div = document.getElementById('total-div');
    const total_heading = document.getElementById('total-heading');
    payment.showModal();
    total_heading.innerText = pre_final_product.product;
    total_div.textContent = pre_final_product.price;
}

function afterNonceFromSqaure(nonce_from_square){
        const totalDivAuthCode = document.getElementById('total-div-auth-code');
    alert(JSON.stringify(final_product));
    final_product.nonce =nonce_from_square;
//        post_payment_to_sqaure(JSON.stringify(final_product));
    post_payment_to_aws_with_sqaure_nonce(JSON.stringify(final_product));
    // console.log(JSON.stringify(final_product));
    totalDivAuthCode.innerText = "Payment Completed. Thanks. Email Sent";
    alert("Payment Completed. Thanks. Email Sent");
    payment.close();
    // Refresh the current page
location.reload();

    // window.location.href = "https://tosuperhuman.com";
    // console.log(final_product);
}
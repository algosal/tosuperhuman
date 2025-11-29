function post_payment_to_aws_with_sqaure_nonce(final_product_strigified) {
    let final_payment_object = {
        stateMachineArn: "arn:aws:states:us-east-1:311653202579:stateMachine:MyStateMachine",
        input: final_product_strigified
    }

    let payment_url = 'https://do4i31zkeh.execute-api.us-east-1.amazonaws.com/v1/payments';
    axios.post(payment_url, final_payment_object).then(data => console.log(data))
}
async function reportFunction(cluster) {
    ///////////////////////////


    await checkcredits().then(credits => {
        console.log("this is data", credits);
        //if credits returned are greater than 1 or equal to 1
        if (credits >= 1) {
            // generatePDFReport(neurons, cluster);
      
        
      
            let userDecisionToBuyTheReport = prompt('You will be charged a non refundable fee of $7.99.' +
                'Please make sure that you have enough neurons stored in your artificial brain to carry on.' +
                'To Accept the responsibility write YES in All CAPS and press enter.\n');
            // console.log(userDecisionToBuyTheReport);
            if (userDecisionToBuyTheReport === "YES") {
                insertReportToTheReportTable(cluster.uuid).then(
                    (data) => {
                        if (data == 200) {
                            showDialogBox("Report Accomplished", "Your report should be found in the Reports. \n Press the button on the nav bar", "Close");
                        }
                        if (data == 400) {
                            showDialogBox("Report Error", "The Report Already Exists, Please Click the Report Button on the Navigation Panel", "Close");
                        }
                        if (data == 500) {
                            showDialogBox("Report Error", "SomethingWent Wrong", "Close");
                        }
                    }
                );
            } else {
                showDialogBox("Report Not Accomplished", "You were NOT Charged", "Close");
            }

        } else {
            alert("You Don't have enough Credits for this Sale, Sorry!.");
            // const msg_div = document.getElementById('message-div');
            // msg_div.innerHTML= `<h1>Credits Message</h1> \
            // <h2>Not Enough Credits</h2> \
            // <h3>Credit Balance:  ${credits}</h3>`
            //  window.location.href="https://tosuperhuman.com/products";
        }
    })
}

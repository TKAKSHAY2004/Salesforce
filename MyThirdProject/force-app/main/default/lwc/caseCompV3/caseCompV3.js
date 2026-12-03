import { LightningElement } from 'lwc';
import getHigh from '@salesforce/apex/OppController.getHigh';
import getLow from '@salesforce/apex/OppController.getLow';
import getMedium from '@salesforce/apex/OppController.getMedium';


export default class CaseCompV3 extends LightningElement {

    caseList

    handleHigh(){
        getHigh()
        .then(result =>{
            this.caseList = result;
        })
        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })

    }

    handleMedium(){
        getMedium()
        .then(result=>{
            this.caseList = result;
        })
        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })

    }

    handleLow(){
        getLow()
        .then(result=>{
            this.caseList = result;
        })
        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })
    }
}
import { LightningElement } from 'lwc';
import getPolicy from '@salesforce/apex/PolicyController.getPolicy';


export default class HonsCompV1 extends LightningElement {

    poList

    handlePolicy(){

        getPolicy()

        .then(result=>{
            this.poList = result;
        })
        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })
    }
}
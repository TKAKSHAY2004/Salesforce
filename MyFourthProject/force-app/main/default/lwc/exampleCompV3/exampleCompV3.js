import { LightningElement } from 'lwc';
import getWon from '@salesforce/apex/LwcClass.getWon';
import getLost from '@salesforce/apex/LwcClass.getLost';

export default class ExampleCompV3 extends LightningElement {

    // oppList;

    // handleStage(){
    //     getStageName()

    //     .then(result=>{
    //         this.oppList = result;
    //     })
    //     .catch((error)=>{
    //         console.log('Error is ',error);
    //     })
    // }

    oppList;

    handleWon(){
        getWon()

        .then(result=>{
            this.oppList = result;
        })

        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })
    }

    handleLost(){
        getLost()

        .then(result=>{
            this.oppList = result;
        })
        .catch((error)=>{
            console.log(JSON.stringify(error.body.message));
        })
    }

    
}
import { LightningElement , wire} from 'lwc';
import getOpportunity from '@salesforce/apex/LwcClass.getOpportunity';

export default class ExampleCompV2 extends LightningElement {
    
    // oppList = [];

    // @wire(getOpportunity)

    // wiredResult({data , error}){
    //     if(data){
    //         this.oppList = data.map(opp =>{
                
    //             let discount = 0;

    //             if(opp.StageName === 'Need Analysis'){
    //                 discount = opp.Amount * 0.10;
    //             }else if(opp.StageName === 'Closed Won'){
    //                 discount = opp.Amount * 0.50;
    //             }
    //             else if(opp.StageName === 'Closed Lost'){
    //                 discount = opp.Amount * 0.25;
    //             }
    //             return{
    //                 ...opp,
    //                 Discount : discount,
    //                 FinalAmount : opp.Amount - discount
    //             }
    //         })
    //     }
    //     else if(error){
    //         console.log('error is ' , error);
    //     }
    // }

    oppList = []

    @wire(getOpportunity)

    wiredResult({data,error}){
        if(data){
            this.oppList = data.map(opp=>{
                let discount = 0;

                if(opp.StageName === 'Need Analysis'){
                    discount = opp.Amount * 0.15;
                }
                else if(opp.StageName === 'Closed Won'){
                    discount = opp.Amount * 0.50;
                }
                else if(opp.StageName === 'Closed Lost'){
                    discount = opp.Amount * 0.25;
                }

                return {
                    ...opp,
                    Discount : discount,
                    FinalAmount : opp.Amount - discount
                }
            })
        }
        if(error){
            console.log('Error is ' , error);
        }
    }
}
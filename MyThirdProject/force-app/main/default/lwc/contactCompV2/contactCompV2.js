import { LightningElement , wire } from 'lwc';
import getContact from '@salesforce/apex/OppController.getContact';


export default class ContactCompV2 extends LightningElement {

    conList = [];

    @wire(getContact)

    wiredResult({data , error}){
        if(data){
            this.conList = data.map(con =>{
                const BirthYear = new Date(con.Birthdate).getFullYear();
                const CurrentYear = new Date().getFullYear();

                return{
                    ...con,
                    Age : CurrentYear - BirthYear
                }
            })
        }
        if(error){
            console.log('Error is',error);
        }
    }

}
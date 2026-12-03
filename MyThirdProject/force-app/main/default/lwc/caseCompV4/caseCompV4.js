import { LightningElement , wire } from 'lwc';
import getCase from '@salesforce/apex/OppController.getCase';
import updatePriority from '@salesforce/apex/OppController.updatePriority';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import {refreshApex} from '@salesforce/apex';

const cols = [
    {label : 'Case Number' , fieldName : 'CaseNumber'},
    {label : 'Subject' , fieldName : 'Subject'},
    {label : 'Type' , fieldName : 'Type'},
    {label : 'Priority' , fieldName : 'Priority'},
    {label : 'Status' , fieldName : 'Status'}
]

export default class CaseCompV4 extends LightningElement {

    caseList
    columns = cols
    wiredCaseResult
    selectedCaseId

    @wire(getCase)
    wireResult(result){
        this.wiredCaseResult = result;
        if(result.data){
            this.caseList = result.data;
        }else if(result.error){
            console.log(result.error);
        }
    }

    handleRowSelection(event){
        const selectedRows = event.detail.selectedRows;
        if(selectedRows.length > 0){
            this.selectedCaseId = selectedRows[0].Id;
        }
    }

    handleUpdate(){
        if(!this.selectedCaseId){
            this.showToast('Error' , 'Please select the Case' , 'error');
            return;
        }
        updatePriority({caseId : this.selectedCaseId})

        .then(()=>{
            this.showToast('Success','Successfully the record is updated','success');
            this.selectedCaseId = null;
            return refreshApex(this.wiredCaseResult);
        })
        .catch((error)=>{
            this.showToast('Error',error.body.message,'error');
        })
    }
    showToast(title,message,variant){
        this.dispatchEvent(new ShowToastEvent({title:title ,  message:message , variant:variant}));
    }
}
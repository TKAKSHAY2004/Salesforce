import { LightningElement , wire} from 'lwc';
import getOpportunity from '@salesforce/apex/LwcClass.getOpportunity';
import updateStageName from '@salesforce/apex/LwcClass.updateStageName';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import {refreshApex} from '@salesforce/apex';

const cols = [
    {label : 'Name' , fieldName : 'Name'},
    {label : 'Close Date' , fieldName : 'CloseDate'},
    {label : 'Stage Name' , fieldName : 'StageName'},
    {label : 'Amount' , fieldName : 'Amount'},
    {label : 'Type' , fieldName : 'Type'}
]
export default class ExampleCompV4 extends LightningElement {

    oppList;
    columns = cols;
    wiredOppResult;
    selectedOppId;

    @wire(getOpportunity)

    wiredResult(result){
        this.wiredOppResult = result;
        if(result.data){
            this.oppList = result.data;
        }
        else if(result.error){
            console.log(result.error);
        }
    }

    handleRowSelection(event){
        const selectedRows = event.detail.selectedRows;
        if(selectedRows.length > 0){
            this.selectedOppId = selectedRows[0].Id;
        }
    }

    handleStageName(){
        if(!this.selectedOppId){
            this.showToast('Error','Please select the row','error');
            return;
        }

        updateStageName({oppId : this.selectedOppId})

        .then(()=>{
            this.showToast('Success','Selected Row is Updated','Success');
            this.selectedRows = null;
            return refreshApex(this.wiredOppResult);
        })

        .catch((error)=>{
            this.showToast('Error',error.body.message,'Error');
        })
    }
    showToast(title,message,variant){
        this.dispatchEvent(new ShowToastEvent({title:title,message:message,variant:variant}));
    }
}
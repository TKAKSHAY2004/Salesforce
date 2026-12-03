import { LightningElement , wire} from 'lwc';
import getAccount from '@salesforce/apex/OppController.getAccount';

export default class AccountCompV1 extends LightningElement {

    @wire(getAccount)
    accList;
}
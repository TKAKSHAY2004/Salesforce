import { LightningElement , wire } from 'lwc';
import getOpportunity from '@salesforce/apex/LwcClass.getOpportunity';

export default class ExampleCompV1 extends LightningElement {

    @wire(getOpportunity)
    oppList
}
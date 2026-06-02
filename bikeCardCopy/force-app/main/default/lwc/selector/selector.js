import { LightningElement, wire } from 'lwc';
import Id from '@salesforce/user/Id';
import { getRecord } from 'lightning/uiRecordApi';
import NAME_FIELD from '@salesforce/schema/User.Name';

export default class Selector extends LightningElement {
    userId = Id;

    @wire(getRecord, { recordId: '$userId', fields: [NAME_FIELD] })
    user;

    connectedCallback() {
        console.log('Selector component connected'); // Debugging line
    }

    get name() {
        console.log('Getter called, wire object:', this.user);
        if (this.user && this.user.data) {
            console.log('User record fields:', this.user.data.fields);
            return this.user.data.fields.Name.value;
        }
        console.log('Wire not ready yet');
        return '';
    }
}

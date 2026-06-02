import { LightningElement, wire } from 'lwc';
import getHouses from '@salesforce/apex/HouseService.getHouses';

export default class HousingMap extends LightningElement {
    mapMarkers = [];
    error;

    @wire(getHouses)
    wiredHouses({ error, data }) {
        if (data) {
            this.mapMarkers = data.map(house => {
                return {
                    location: {
                        Street: house.Address__c,
                        City: house.City__c,
                        State: house.State__c,
                        Country: 'USA'
                    },
                    title: house.Name,
                    description: `Price: ${house.Price__c}, Beds: ${house.Bedroom__c}, Baths: ${house.Bathrooms__c}`
                };
            });
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.mapMarkers = [];
        }
    }
}

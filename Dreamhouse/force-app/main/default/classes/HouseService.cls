public with sharing class HouseService {
    @AuraEnabled(cacheable=true)
    public static List<House__c> getHouses() {
        return [
            SELECT Id, Name, Address__c, State__c, City__c, Zip__c, Price__c, Bedroom__c, Bathrooms__c, Picture__c
            FROM House__c
        ];
    }
}

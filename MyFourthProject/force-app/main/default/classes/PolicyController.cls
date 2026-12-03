public with sharing class PolicyController {
    
    @AuraEnabled(cacheable=true)
    public static List<Policy_Detail__c> getPolicy(){
        return[
            select Id , Policy_ID__c, Policy_Name__c , Policies_Benefits__c , Policy_Duration__c , Cover_Amount__c
            from Policy_Detail__c
        ];
    }
}
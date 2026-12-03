public with sharing class OppController {
    
    @AuraEnabled(cacheable = true)
    public static List<Account> getAccount(){
        return[
            select Id , Name ,  Rating , Type
            from Account
            where Type != null and Rating !=null
            Limit 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Contact> getContact(){
        return[
            select Id , Name , Email , Birthdate
            from Contact
            where Birthdate != null
            Limit 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Case> getHigh(){
        return [
            select Id , CaseNumber, Subject , Type ,  Priority , Status
            from Case
            where Priority = 'High'
            Limit 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Case> getMedium(){
        return [
            select Id , CaseNumber, Subject , Type ,  Priority , Status
            from Case
            where Priority = 'Medium'
            Limit 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Case> getLow(){
        return [
            select Id , CaseNumber, Subject , Type ,  Priority , Status
            from Case 
            where Priority = 'Low'
            Limit 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Case> getCase(){
        return[
            select Id , CaseNumber, Subject , Type ,  Priority , Status
            from Case 
            Limit 10
        ];
    }

    @AuraEnabled
    public static void updatePriority(Id caseId){
        
        Case c = [

            select Id , Priority 
            from Case 
            where id = : caseId
            Limit 1
        ];

        c.Priority = 'Low';

        update c;
    }
}
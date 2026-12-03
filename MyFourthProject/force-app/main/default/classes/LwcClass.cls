public with sharing class LwcClass {
    
    @AuraEnabled(cacheable = true)
    public static List<Opportunity> getOpportunity(){
        return[
            select Id , Name , CloseDate , StageName , Type , Amount
            from Opportunity
            LIMIT 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Opportunity> getWon(){
        return[
            select Id , Name , CloseDate , StageName , Type , Amount
            from Opportunity
            where StageName = 'Closed Won'
            LIMIT 10
        ];
    }

    @AuraEnabled(cacheable = true)
    public static List<Opportunity>  getLost(){
        return [
            select Id , Name , CloseDate , StageName , Type , Amount
            from Opportunity
            where StageName = 'Closed Lost'
            LIMIT 10
        ];
    }

    @AuraEnabled
    public static void updateStageName(Id oppId){
        Opportunity o =[
            select Id , StageName
            from Opportunity
            where Id =: oppId
        ];

        o.StageName = 'Closed Won';

        update o;
    }
}
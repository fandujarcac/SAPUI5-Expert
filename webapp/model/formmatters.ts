import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Controller from "sap/ui/core/mvc/Controller";
import ResourceModel from "sap/ui/model/resource/ResourceModel";

export default{
    statusText : function (this : Controller, status: string) : string | undefined {
        //Primero accedemos al modelo para leer los status que están el el i18n
        const resourceModel = this.getOwnerComponent()?.getModel("i18n") as ResourceModel; 
        //ahora vamos al paquete del i18n
        const resourceBundle = resourceModel.getResourceBundle() as ResourceBundle;
        switch (status) {
            case 'A': return resourceBundle.getText("invoicesStatusA");  //New
            case 'B': return resourceBundle.getText("invoicesStatusB");  //In porgress
            case 'C': return resourceBundle.getText("invoicesStatusC");  //Done
            default:  return status;
        }
  
    }
}

import Controller from "sap/ui/core/mvc/Controller";
import MessageToast from "sap/m/MessageToast";
import View from "sap/ui/core/mvc/View";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace com.logaligroup.invoices.controller
 */
export default class Main extends Controller {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {
        this.loadModel();
    }

    //Se define el modelo en este controlador, pero solo puede ser utilizado en su propia vista Main
    private loadModel (): void {
        let data = {
            recipient: {
                name: "Word Modelo"
            }
        };
        let model = new JSONModel(data);
        this.getView()?.setModel(model,"modelo_view");
    }

    public onShowMessage(): void{
        /** console.log("Hello Fran!!"); */
        //MessageToast.show("Hola Fran");

        //Primera forma de recuperar el texto del modelo i18n
        //Para recuperar el modelo i18n en el controlador, se debe hacer a través de la vista.
        //Para ello se va a recuperar, primero la vista y se indica que se devuelve el tipo vista View
        // después el modelo y hay que indicar qué tipo de datos tiene el modelo.(se añade el import cuando se define con AS el tipo)
        
        let resourceModel = (this.getView() as View).getModel("i18n") as ResourceModel; //El tipo lo hemos encontrado en el manifest.json
        // para la extracción tenemos que utilizar el paquete 
        //Un ResourceBundle es un "paquete" de recursos (como un diccionario) que permite que una aplicación hable el idioma del usuario. 
        let sMessage = (resourceModel.getResourceBundle() as ResourceBundle).getText("helloWorld") as string;
        //el "helloWordl" es la etiqueta que hay en el i18n
        MessageToast.show(sMessage);

        //Segunda forma de recuperar el modelo i18n
        //Esta utiliza el Component.ts, porque se carga antes que la vista y no aseguramos de que no haya problemas, porque
        //el método anterior podría fallar en renderizado y no accederíamos al i18n
        let resourceModel2 = (this.getOwnerComponent() as UIComponent).getModel("i18n") as ResourceModel;
        let sMessage2 = (resourceModel.getResourceBundle() as ResourceBundle).getText("helloWorld2") as string;
        //el "helloWordl" es la etiqueta que hay en el i18n
        MessageToast.show(sMessage2);
        //RECOMENDACIÓN: utilizar la segunda forma para evitar si ha habido problemas en la vista.

    
    }
}
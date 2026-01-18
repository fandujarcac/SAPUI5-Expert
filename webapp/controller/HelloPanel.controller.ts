import Controller from "sap/ui/core/mvc/Controller";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Dialog from "sap/m/Dialog";
import MessageToast from "sap/m/MessageToast";
import UIComponent from "sap/ui/core/UIComponent";
import ResourceModel from "sap/ui/model/resource/ResourceModel";

import Fragment from "sap/ui/core/Fragment";
import View from "sap/ui/core/mvc/View";

/**
 * @namespace com.logaligroup.invoices.Controller
 */

export default class HellowPanel extends Controller {
    // Se va a definir una variable global, para la apertura del Dialog
    // para que en la función se indique el tipo de dato que se va a devolver.
    //y es global para que pueda ser utilizada en todos los métodos de este controlador
    private dialog: Dialog;

    onInit(): void | undefined {

    }

    public onShowMessage(): void {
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

    // Se va a crear una función asíncrona, que requiere siempre una promesa, y eso significa
    // que solo se ejecutará cuando se cumpla la promesa. En este caso, la promesa será el fragmento
    // y debe esperar hasta que se pueda pasar el fragmento con AWAIT y retornará un Dialog
    public async onOpenDialog(): Promise<void> {
        let view = this.getView() as View;
        
        //Si no está definido el dialog se carga de forma asíncrona
        if (!this.dialog) {
            this.dialog = await Fragment.load({
                    id: view.getId(),
                    name: "com.logaligroup.invoices.fragment.Dialog",
                    
                    controller: this //con esto cualquier método definido aquí se puede utilizar en el fragmento
                                     //si no se pone, no se ejectuaría el onCloseDialog
            }) as Dialog;
        }
        //Se añade la dependencia del diálogo a la vista
        view.addDependent(this.dialog);
        this.dialog.open();
    }

    public onCloseDialog() : void {
        this.dialog.close();
    }
}
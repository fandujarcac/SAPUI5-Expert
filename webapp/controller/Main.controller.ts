import Controller from "sap/ui/core/mvc/Controller";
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

    
}
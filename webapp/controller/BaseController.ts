import Controller from "sap/ui/core/mvc/Controller";
import Router from "sap/ui/core/routing/Router";
import Component from "../Component";
import Model from "sap/ui/model/Model";
import View from "sap/ui/core/mvc/View";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import History from "sap/ui/core/routing/History";
import EventBus from "sap/ui/core/EventBus";

/**
 * @namespace com.logaligroup.employees.controller
 */

// Se van a definir métodos que se llaman muy a menudo.
export default class BaseController extends Controller {

    public getRouter () : Router {
        return (this.getOwnerComponent() as Component).getRouter();
    }

    public getModel (name? : string) : Model {
        return this.getView()?.getModel(name) as Model;
    }

    public setModel (model: Model, name?: string) : View | undefined {
        return this.getView()?.setModel(model, name);
    }

    //Con este método podemos acceder al i18n solo con llamar a este método
    public getResourceBundle () : ResourceBundle {
        let model = this.getOwnerComponent()?.getModel("i18n") as ResourceModel;
        return model.getResourceBundle() as ResourceBundle;
    }

    public onNavToBack () : void {
        let sPreviusHash = History.getInstance().getPreviousHash();

        if (sPreviusHash !== undefined) {
            history.go(-1);
        } else {
            this.getRouter().navTo("RouteMain");   //este la ruta principal definido en manifest.json
        }
    }

    public getEventBus () : EventBus {
        return this.getEventBus() as EventBus;
    }
}
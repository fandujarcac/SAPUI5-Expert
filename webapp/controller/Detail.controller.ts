import extend from "sap/base/util/extend"
import Controller from "sap/ui/core/mvc/Controller"
import Component from "../Component"
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import View from "sap/ui/core/mvc/View";
import History
 from "sap/ui/core/routing/History";
import { ProductRating$ChangeEvent } from "../control/ProductRating";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import MessageToast from "sap/m/MessageToast";
import ProductRating from "../control/ProductRating";
/**
 * @namespace com.logaligroup.invoices.controller
 */

export default class Detail extends Controller {

    public onInit(): void | undefined {
        //Se accede al componente para conseguir la ruta
        const router = (<Component>this.getOwnerComponent()).getRouter();
            //ahora le decimos que se active un código cada vez que el usuario entre
            //en Detail. Es cada vez que detecta un cambio en la url y al ruta es RouteDetails
            //y el código que se va a ejecutar es el que definamos en el método onBindingContextRoute
            // y es importante pasarle el this como referencia para que se le pueda llamar.
            // el attachpatternmatched es un manejador y hay que definir el tipo con el import Route$PatternMatchedEvent
            router.getRoute("RouteDetails")?.attachPatternMatched(this.onBindingContextRoute,this);
            //También se podría hacer
            //router.getRoute("RouteDetails")?.attachPatternMatched(this.onBindingContextRoute).bind(this);
    }

    //este será el método que detecta cuando se entra a la vista detalle
    public onBindingContextRoute (event : Route$PatternMatchedEvent) : void {
        
        //reset al control ProductRating por si está bloqueado
        (this.byId("ProductRating") as ProductRating).reset();
        
        //console.log(event);
        //se va a recuperar el path de la url
        let args = event.getParameter("arguments") as any;
        //const path = args.path;
        //console.log(path);
        const path = window.decodeURIComponent(args.path);
        const view = this.getView() as View;

        //Ahora se le va a pasar el binding a la vista con el modelo northwind,
        //para enlazar el contexto del modelo a la vista
        view.bindElement({
            path: path,
            model: 'northwind'
        });

    }

       public onNavToBack () : void {
        const history = History.getInstance();
        //Con lo siguiente se va a recuperar la url anterior a la que hay actualmente.
        const previusHash = history.getPreviousHash();

        // Se comprueba si el previusHash tiene un valor, si es así se recupera de la historia el anterior y se navega
        //sino no ha recuperado nada, se navega a la vista principa´l.
        if (previusHash !== undefined) {
            window.history.go(-1);  //navega a la historia anterior
        } else {
            const router = (<Component>this.getOwnerComponent()).getRouter();
            router.navTo("RouteMain");  //Que es la routa del main 
        }
    }

    public onRatingChange (event:ProductRating$ChangeEvent) : void {
        const value = event.getParameter("value");
        let resourceBundle = (this.getView()?.getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        MessageToast.show(resourceBundle.getText("productConfirmation",[value]) || '');
    }
}

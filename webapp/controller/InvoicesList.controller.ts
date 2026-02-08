import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { SearchField$SearchEvent } from "sap/m/SearchField";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import List from "sap/m/List";
import ListBinding from "sap/ui/model/ListBinding";
import Component from "../Component";
import Event from "sap/ui/base/Event";
import ObjectListItem from "sap/m/ObjectListItem";
import Context from "sap/ui/model/odata/v2/Context";


/**
 * @namespace com.logaligroup.invoices.controller
 */

export default class InvoicesList extends Controller{

    public onInit(): void {
        // para cargar la declaración del modelo que tenemos abajo
        this.currendyModel();
    }
    // Se va a declarar un objeto que se utilizará como un JSON,
    // Después habrá que publicarlo para la vista.
    private currendyModel () : void {
        let data = {
            usd: "USD"
        };
        //Se convierte el objeto data en un JSON
        const model = new JSONModel(data);
        // Ahora se publica el modelo en la vista, el primer argumento es el modelo (model)
        // y el segundo es el nombre que le queremos dar al modelo (currency)
        this.getView()?.setModel(model,"currency");
    }

    public onSearchPress (event : SearchField$SearchEvent) : void {
        //Hay varias formas de recuperar el texto que se escribe en el buscador
        const sQuery = event.getParameter("query");  //obtiene un parámetro en específico
        const sQuery2 = event.getParameters().query; //obtiene todos los parámetros

        let aFilters = [];

        if (sQuery) {
            aFilters.push(
                // Ahora se crea el filtro, y se indica el campo sobre el que se va a filtrar, el operador
                // que en este caso es Contiene (como un like) y por último el valor (si el operador es BT se utilizan 2 valores)
            // new Filter("ProductName",FilterOperator.Contains, sQuery)   esto es para un filtro
                // si queremos filtrar por más de un campo
                new Filter({
                    filters: [ //Creamos un array con filtros. filters es una propiedad
                        new Filter("ProductName",FilterOperator.Contains, sQuery),
                        new Filter("ShipperName",FilterOperator.Contains, sQuery),
                    ],
                    and: false  //el atributo and indica si se utiliza un Y o un O
                })


            );
        }

            //Por último se recupera la lista sobre la que se va a aplicar el filtro, se hace por medio de su id.
        const list = this.byId("List") as List;
            //Ahora se obtiene el listado de enlaces, sobre lo que tiene los items
        const binding = list.getBinding("items") as ListBinding;
        binding.filter(aFilters); //Sobre esa lista de enlaces se aplica el filtro


    }

    public onNavToDetail(event : Event) : void {
        const item = event.getSource() as ObjectListItem;
        //console.log(item);
        const  bindingContext =item.getBindingContext("northwind") as Context;

        //console.log(bindingContext.getObject());                  //Obtiene el objeto completo
        //console.log(bindingContext.getPath());                    //Obtiene la uri o rul de un objeto específico
        // console.log(bindingContext.getProperty("ProductName"));  //Obtiene el valor de un campo específico

        const path = bindingContext.getPath();
        console.log(path);
        //Se necesita pasar la url condificada porque con la url del path no reconoce todos los caracteres
        // y con el encodeURIComponent se consigue que los reconozca todos para pasar la url 
        console.log(window.encodeURIComponent(path));

        // recuperamos la ruta del componente.ts
        const router = (this.getOwnerComponent() as Component).getRouter();
        router.navTo("RouteDetails", {  // Le pasamos el nombre de la ruta del manifest.json
                     path: window.encodeURIComponent(path)
        });  
    }

 
}
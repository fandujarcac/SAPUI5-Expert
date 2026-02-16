import BaseController from "./BaseController";
import Control from "sap/ui/core/Control";
import { FilterBar$ClearEvent, FilterBar$SearchEvent } from "sap/ui/comp/filterbar/FilterBar";
import Input from "sap/m/Input";
import ComboBox from "sap/m/ComboBox";
import Filter from "sap/ui/model/Filter";
import { table } from "sap/m/library";
import Table from "sap/m/Table";
import ListBinding from "sap/ui/model/ListBinding";
import FilterOperator from "sap/ui/model/FilterOperator";
import * as XLSX from "xlsx";

/**
 * @namespace com.logaligroup.employees.controller
 */
export default class Main extends BaseController {

    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {

    }

    public onFilterSearchPress(event: FilterBar$SearchEvent) : void {
//  El evento siemrpre es el nombre del control $ y el nombre del evento
//  Ahorase necesita acceder a los filtros que hay en pantalla
        const array = event.getParameter("selectionSet") as Control[];   //con Control[] le decimos que devuelve 
                                                                         //un array de controles
        //console.log(array);
        const input = array[0] as Input;            //getValue()        Son los métodos para recuperar el valor que hay escrito en el filtro
        const combobox = array[1] as ComboBox;      //getSelectedKey()  "
        const sEmployee = input.getValue();
        const sCountry = combobox.getSelectedKey();

        let filters=[];  //se declara un array de filtros

        if (sEmployee) {  //Si no está vacio el input
            //filters.push(new Filter("EmployeeID", FilterOperator.EQ, sEmployee));            
            filters.push(
                new Filter({
                    filters:[
                        new Filter("EmployeeID", FilterOperator.EQ, sEmployee),
                        new Filter({
                            filters:[
                                new Filter("FirstName", "Contains", sEmployee),
                                new Filter("LastName", FilterOperator.Contains, sEmployee),
                            ],
                            and: false  //esto es porque es un operador OR
                        })
                    ],
                    and: false  //esto es porque es EmployeeID OR (FisrtName Or LastName)
                    })
                );

        }

        if (sCountry) {   //Si no está vacio el Combox
            filters.push(new Filter("Country", "EQ", sCountry));
        }

        const table = this.byId("IDtabla") as Table;
        //ahora creamos el flujo para llegar a los datos
        const binding = table.getBinding("items") as ListBinding;
        binding.filter(filters);
    }

   public onClearPress(event: FilterBar$ClearEvent) : void {
//  El evento siemrpre es el nombre del control $ y el nombre del evento
//  Ahorase necesita acceder a los filtros que hay en pantalla
        const array = event.getParameter("selectionSet") as Control[];   //con Control[] le decimos que devuelve 
                                                                         //un array de controles
        const input = array[0] as Input;            //getValue()        Son los métodos para recuperar el valor que hay escrito en el filtro
        const combobox = array[1] as ComboBox;      //getSelectedKey()  "
        input.setValue("");
        combobox.setSelectedKey("");
        this.onFilterSearchPress(event);   //con esto le pasamos el evento para que ejecute sin filtro
   }

    public onExportToExcel() : void {


    }
} 
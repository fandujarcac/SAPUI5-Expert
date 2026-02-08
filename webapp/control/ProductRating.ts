import Control from "sap/ui/core/Control";
import RenderManager from "sap/ui/core/RenderManager";
import { MetadataOptions } from "sap/ui/core/Element";

import RatingIndicator from "sap/m/RatingIndicator";
import Label from "sap/m/Label";
import Button from "sap/m/Button";

/**
 * @namespace com.logaligroup.invoices.control
 */

export default class ProductRating extends Control{

    constructor(idOrSettings?: string | $ProductRatingSettings);
    constructor(id?: string, settings?: $ProductRatingSettings);
    constructor(id?: string, settings?: $ProductRatingSettings) { super(id, settings); }

    static readonly metadata : MetadataOptions = {
        properties : {
            value: {                //Es el nombre de la propiedad, 
                                    // siempre se crea el método get y set -->getValue() and setValue()
                type: 'float',      //siempre se indica el tipo 
                defaultValue: 0     //siempre se indica un valor por defecto
            },
            //si creamos una propiedad con otro nombre, por ejemplo jorge
            jorge: {                //crea los métodos getJorge() and setJorge()
                type: 'string',
                defaultValue: ''
            }
        },

        aggregations : {
            _rating: {
                type: 'sap.m.RatingIndicator',  //El tipo que utilizará
                multiple: false,                //para que sea 0..1                    
                visibility: 'hidden'            //como es un control privado debe estar oculto
            },
            _label: {
                type: 'sap.m.Label',            //El tipo que utilizará
                multiple: false,                //para que sea 0..1                    
                visibility: 'hidden'            //como es un control privado debe estar oculto
            },
            _button: {
                type: 'sap.m.Button',           //El tipo que utilizará
                multiple: false,                //para que sea 0..1                    
                visibility: 'hidden'            //como es un control privado debe estar oculto
            }
        },
        events : {
            change: {               //Nuestro evento se va a llamar chage, cuando se produzca cualquier cambio.
                parameters: {
                    value: 'float'
                }
            }
        }
    } 

    init () : void {
        this.setAggregation("_rating", new RatingIndicator({
            value: this.getValue(),
            iconSize: "2rem"
        }));

        this.setAggregation("_label", new Label({
            text: "{i18n>productRatingLabelInitial}"
        }).addStyleClass("sapUiSmallMargin"));

        this.addAggregation("_button", new Button({
            text: "{i18n>productRatingButton}"
        }).addStyleClass("sapUiSmallMarginTopBottom"));

    }

    renderer = {
        apiVersion: 4,
        render: (rm: RenderManager, control: ProductRating) => {
            rm.openStart("div",control);  //abriría en xml un -->   <div esto se hace para abrir un contenedor
            rm.class("productRating");  //Hace referenica a la clase que hay en el CSS, 
                                        // en este caso deja un margen de 0.75 rem
            rm.openEnd();                 //cerraría con un > y así tendríamos <div>
                rm.renderControl(<Control> control.getAggregation("_rating"))
                rm.renderControl(<Control> control.getAggregation("_label"))
                rm.renderControl(<Control> control.getAggregation("_button"))
            rm.close("div");              //insertaría un cierre de div --> </div>
        }
    }
}

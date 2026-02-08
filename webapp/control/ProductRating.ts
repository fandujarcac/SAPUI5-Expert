import Control from "sap/ui/core/Control";
import RenderManager from "sap/ui/core/RenderManager";
import { MetadataOptions } from "sap/ui/core/Element";

import RatingIndicator, { RatingIndicator$LiveChangeEvent } from "sap/m/RatingIndicator";
import Label from "sap/m/Label";
import Button from "sap/m/Button";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";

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
            iconSize: "2rem",
            liveChange: this._onRate.bind(this)  //le pasamos el this para que pueda utilizarse en la función
        }));

        this.setAggregation("_label", new Label({
            text: "{i18n>productRatingLabelInitial}"
        }).addStyleClass("sapUiSmallMargin"));

        this.setAggregation("_button", new Button({
            text: "{i18n>productRatingButton}",
            press: this._onSubmit.bind(this)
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

    //Cada evento tiene puede recuperar el control que ha generado el evento, en este caso LiveChangeEvent
    _onRate (event: RatingIndicator$LiveChangeEvent) : void {
        console.log("He pulsado las estrellas");
        let rating = event.getSource() as RatingIndicator;
        // primero debemos acceder al modelo i18n para recuperar el texto que queremos mostrar
        let resourceBundle = (this.getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        //queremos recupear productRatingLabelIndicator=Your rating: {0} out of {1} y obtener la extrella pulsada y 
        // el maximo de estrellas.
        let iValue = rating.getValue() as number;
        let iMaxValue = rating.getMaxValue() as number;
        console.log({iValue, iMaxValue});
        this.setProperty("value",iValue);
        (this.getAggregation("_label") as Label).setText(resourceBundle.getText("productRatingLabelIndicator", [iValue,iMaxValue]));
        (this.getAggregation("_label") as Label).setDesign("Bold");
    }

    _onSubmit () : void {
        let resourceBundle = (this.getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        // Se va a bloquear el control _rating, para ello se coge el control y se le pone enable = false
        (this.getAggregation("_rating") as RatingIndicator).setEnabled(false);
        (this.getAggregation("_button") as Button).setEnabled(false);
        (this.getAggregation("_label") as Label).setText(resourceBundle.getText("productRatingLabelFinal"));

        //Ahora se va a disparar un evento automáticamente
        //este disparador de eventos se puede ver en ProductRating.gen.d.ts 
        this.fireEvent('change', {
            value: this.getValue()
        });
    }

    // para resetear las estrellas.
    mySetValue (value: number) : ProductRating {
        this.setProperty("value", value);
        (this.getAggregation("_rating") as RatingIndicator).setValue(value);
        return this;
    }
    reset () : void{
        let resourceBundle = (this.getModel("i18n") as ResourceModel).getResourceBundle() as ResourceBundle;
        this.mySetValue(0);
        (this.getAggregation("_rating") as RatingIndicator).setEnabled(true);
        (this.getAggregation("_button") as Button).setEnabled(true);
        (this.getAggregation("_label") as Label).setText(resourceBundle.getText("productRatingLabelInitial"));
        (this.getAggregation("_label") as Label).setDesign("Standard");
    }
}

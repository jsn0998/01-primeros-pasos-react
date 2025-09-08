import React from 'react'

export const EventosComponente = () => {

    const hasDadoClick =(e, nombre)=>{
        alert("Has dado clic al boton");
    }

    function hasDadoDobleCick(e){
        alert("Has dado doble click");
    }

    const hasEntrado =(e, accion)=>{
        console.log(`Has ${accion} a la caja con el mouse !!`);
    }

    const estasDentro=e=>{
        console.log("Estas dentro del input, mete tu nombre");
    }

    const estasFuera=e=>{
        console.log("Estas fuera del input");
    }

    return (
        <div>
            <h1>Eventos de React</h1>

            <p>
                {/* Evento click*/}
                <button onClick={
                    (e)=>{
                        hasDadoClick(e, "Victor");
                        // console.log("Hola soy un evento click");
                    }
                /*
                    hasDadoClick
                    */
                }>Dame click</button>
            </p>

            <p>
                {/* Evento doble click*/}
                <button onDoubleClick={
                    (e)=>{
                        hasDadoDobleCick();
                    }
                }>Dame doble click</button>
            </p>  

            <div id="caja" 
                onMouseEnter={ e=>hasEntrado(e, "entrado") }
                onMouseOuter={ e=>hasEntrado(e, "entrado") }
            >
                Pasa por encima !!
            </div>

            <p>
                <input 
                type="text" 
                onFocus={estasDentro} 
                onBlur={estasFuera}
                placeholder="Introduce tu nombre"
                />
            </p>
            
        </div>
    )
}

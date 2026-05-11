let listMiembro = new Array()
let ventana

function Miembro(id, nombre, genero) {
    this.id = id
    this.nombre = nombre
    this.genero = genero

    this.getId = function() {
        return this.id
    }
    this.getNombre = function(){
        return this.nombre
    }
    this.getGenero = function(){
        return this.genero
    }
    this.setId = function(newId){
        this.id = newId
    }
    this.verAll = function(){
        window.alert(this.id+"-"+this.nombre+"-"+this.genero)
    }
}

function cargarMiembros(){
    listMiembro[0] = new Miembro(55,'Pepe','Masculino')
    listMiembro[1] = new Miembro(52,'Pascuala','Femenino')
    listMiembro[2] = new Miembro(15,'Santi','Masculino')
    listMiembro.push(new Miembro(33,'Luna','Femenino'))
    listMiembro.unshift(new Miembro(10,'Mila','Femenino'))
    listMiembro[listMiembro.length] = new Miembro(11,'Aramís','Masculino')
}

function mostrarMiembros() {
    for (let i = 0; i < listMiembro.length; i++) {
        listMiembro[i].verAll()
    }
}

function agregarMiembro() {
    let id = parseInt(document.getElementById("ide").value)
    let nombre = document.getElementById("nombre").value
    let genero = document.getElementsByName("genero")
    let sel
    for (let i = 0; i < genero.length; i++) {
        if (genero[i].checked)
            sel = genero[i].value
    }
    listMiembro.push(new Miembro(id, nombre, sel))
    window.alert('Miembro agregado exitosamente!')
}

function mostrarMiembroVentana() {
    ventana = window.open("","","height=400,width=500")
    content = "<html><head><title>Lista de Miembros</title></head><body bgcolor='#20c996c4'>"
    ventana.document.write(content)
    for (let i = 0; i < listMiembro.length; i++) {
        ventana.document.write(listMiembro[i].getId()+" - "+listMiembro[i].getNombre())
        ventana.document.write("<br>")
    }
    content = "</body></html>"
    ventana.document.write(content)
}

function eliminarMiembro() {
    let idEliminar = parseInt(document.getElementById("idEliminar").value)
    for (let i = 0; i < listMiembro.length; i++) {
        if (listMiembro[i].getId() === idEliminar) {
            listMiembro.splice(i, 1)
            window.alert('Miembro eliminado exitosamente!')
            break
        } else if (i === listMiembro.length - 1) {
            window.alert('Miembro no encontrado!')
        }
    }
}

function actualizarMiembro(){
    let idBuscar = parseInt(document.getElementById("idBuscar").value)
    let nuevoNombre = document.getElementById("nuevoNombre").value
    for (let i = 0; i < listMiembro.length; i++) {
        if (listMiembro[i].getId() === idBuscar) {
            listMiembro[i].nombre = nuevoNombre
            window.alert('Miembro actualizado exitosamente!')
            break
        } else if (i === listMiembro.length - 1) {
            window.alert('Miembro no encontrado!')
        }
    }
}
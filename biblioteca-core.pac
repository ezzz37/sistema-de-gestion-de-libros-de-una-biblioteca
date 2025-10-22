| package |
package := Package name: 'biblioteca-core'.
package paxVersion: 1;
	basicComment: ''.

package classNames
	add: #Autor;
	add: #Biblioteca;
	add: #Libro;
	add: #LibroRegular;
	add: #Manual;
	add: #Prestamo;
	yourself.

package binaryGlobalNames: (Set new
	yourself).

package globalAliases: (Set new
	yourself).

package setPrerequisites: #(
	'..\..\Documents\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\Base\Dolphin'
	'..\..\Documents\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\Base\Dolphin Legacy Date & Time').

package!

"Class Definitions"!

Object subclass: #Autor
	instanceVariableNames: 'idAutor nombre apellido anioNacimiento nacionalidad'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #Biblioteca
	instanceVariableNames: 'nombre barrio anioCreacion cantidadPersonal catalogo autores prestamos'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #Libro
	instanceVariableNames: 'titulo anioPublicacion genero codigoIdentificacion cantCopiasDisponibles autores'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #Manual
	instanceVariableNames: 'vecesSolicitado'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #Prestamo
	instanceVariableNames: 'idPrestamo fechaRetiro fechaPrevistaDevolucion fechaDevolucion dniLector nombreLector estado libro biblioteca'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Libro subclass: #LibroRegular
	instanceVariableNames: ''
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

"End of package definition"!

"Source Globals"!

"Classes"!

Autor guid: (GUID fromString: '{e9534ec4-82dc-4095-a5ca-102aba236b86}')!

Autor comment: ''!

!Autor categoriesForClass!Biblioteca-Core-Modelo
! !

!Autor methodsFor!

anioNacimiento                 ^ anioNacimiento.!

apellido                       ^ apellido.!

idAutor                        ^ idAutor.!

idAutor: unId nombre: unNombre apellido: unApellido anio: unAnio nacionalidad: unaNacionalidad
    idAutor := unId.
    nombre := unNombre.
    apellido := unApellido.
    anioNacimiento := unAnio.
    nacionalidad := unaNacionalidad.!

nacionalidad                   ^ nacionalidad.!

nombre                         ^ nombre.! !

!Autor categoriesForMethods!
anioNacimiento!public! !
apellido!public! !
idAutor!public! !
idAutor:nombre:apellido:anio:nacionalidad:!public! !
nacionalidad!public! !
nombre!public! !
!

Biblioteca guid: (GUID fromString: '{97188f39-f010-4910-a677-6df699706be8}')!

Biblioteca comment: ''!

!Biblioteca categoriesForClass!Biblioteca-Core-Modelo
! !

!Biblioteca methodsFor!

anioCreacion                   ^ anioCreacion.!

autores                        ^ autores.!

barrio                         ^ barrio.!

cantidadPersonal                ^ cantidadPersonal.!

catalogo                       ^ catalogo.!

initialize
    super initialize.
    catalogo := OrderedCollection new.
    autores := OrderedCollection new.
    prestamos := OrderedCollection new.!

nombre                         ^ nombre.!

nombre: unNombre barrio: unBarrio anio: unAnio personal: unaCantidad catalogo: unCatalogo autores: colAutores prestamos: colPrestamos
    nombre := unNombre.
    barrio := unBarrio.
    anioCreacion := unAnio.
    cantidadPersonal := unaCantidad.
    catalogo := unCatalogo ifNil: [ OrderedCollection new ].
    autores := colAutores ifNil: [ OrderedCollection new ].
    prestamos := colPrestamos ifNil: [ OrderedCollection new ].!

prestamos                      ^ prestamos.! !

!Biblioteca categoriesForMethods!
anioCreacion!public! !
autores!public! !
barrio!public! !
cantidadPersonal!public! !
catalogo!public! !
initialize!private! !
nombre!public! !
nombre:barrio:anio:personal:catalogo:autores:prestamos:!public! !
prestamos!public! !
!

Libro guid: (GUID fromString: '{bc1cca31-24ab-40db-a71e-5b0c9dd45505}')!

Libro comment: ''!

!Libro categoriesForClass!Biblioteca-Core-Modelo
! !

!Libro methodsFor!

anioPublicacion                ^ anioPublicacion.!

autores                        ^ autores.!

cantCopiasDisponibles          ^ cantCopiasDisponibles.!

codigoIdentificacion           ^ codigoIdentificacion.!

genero                         ^ genero.!

initialize
    super initialize.
    autores := OrderedCollection new.
    cantCopiasDisponibles := 0.
!

titulo                         ^ titulo.!

titulo: unTitulo anio: unAnio genero: unGenero codigo: unCodigo copias: n autores: colAutores
    titulo := unTitulo.
    anioPublicacion := unAnio.
    genero := unGenero.
    codigoIdentificacion := unCodigo.
    cantCopiasDisponibles := n.
    autores := colAutores ifNil: [ OrderedCollection new ].! !

!Libro categoriesForMethods!
anioPublicacion!public! !
autores!public! !
cantCopiasDisponibles!public! !
codigoIdentificacion!public! !
genero!public! !
initialize!private! !
titulo!public! !
titulo:anio:genero:codigo:copias:autores:!public! !
!

!Libro class methodsFor!

isAbstract
    ^ true
!

new
    self == Libro ifTrue: [ self error: 'Libro es una clase abstracta, cree una subclase.' ].
    ^ super new
! !

!Libro class categoriesForMethods!
isAbstract!public! !
new!public! !
!

Manual guid: (GUID fromString: '{4244c615-1e21-496d-8d7c-24ffe39666ad}')!

Manual comment: ''!

!Manual categoriesForClass!Biblioteca-Core-Modelo
! !

!Manual methodsFor!

initialize
    super initialize.
    vecesSolicitado := 0.!

vecesSolicitado                ^ vecesSolicitado.!

vecesSolicitado: unEntero
    vecesSolicitado := unEntero.! !

!Manual categoriesForMethods!
initialize!private! !
vecesSolicitado!public! !
vecesSolicitado:!public! !
!

Prestamo guid: (GUID fromString: '{8df11f7a-f99b-4849-a2dd-1998a805a656}')!

Prestamo comment: ''!

!Prestamo categoriesForClass!Kernel-Objects! !

!Prestamo methodsFor!

biblioteca                     ^ biblioteca.!

dniLector                      ^ dniLector.!

estado                         ^ estado.!

fechaDevolucion                ^ fechaDevolucion.!

fechaPrevistaDevolucion        ^ fechaPrevistaDevolucion.!

fechaRetiro                    ^ fechaRetiro.!

id: unId retiro: fechaR prevista: fechaPrev devolucion: fechaDev lectorDni: unDni lectorNombre: unNombre estado: unEstado libro: unLibro biblioteca: unaBiblioteca
    idPrestamo := unId.
    fechaRetiro := fechaR.
    fechaPrevistaDevolucion := fechaPrev.
    fechaDevolucion := fechaDev.
    dniLector := unDni.
    nombreLector := unNombre.
    estado := unEstado.
    libro := unLibro.
    biblioteca := unaBiblioteca.!

idPrestamo                     ^ idPrestamo.!

initialize
    super initialize.
    estado := #pendiente.
    fechaRetiro := Date today.
    fechaPrevistaDevolucion := Date today addDays: 7.
    fechaDevolucion := nil.
!

libro                          ^ libro.!

nombreLector                   ^ nombreLector.! !

!Prestamo categoriesForMethods!
biblioteca!public! !
dniLector!public! !
estado!public! !
fechaDevolucion!public! !
fechaPrevistaDevolucion!public! !
fechaRetiro!public! !
id:retiro:prevista:devolucion:lectorDni:lectorNombre:estado:libro:biblioteca:!public! !
idPrestamo!public! !
initialize!private! !
libro!public! !
nombreLector!public! !
!

LibroRegular guid: (GUID fromString: '{8d769773-897a-4601-8acb-8fdb742957c9}')!

LibroRegular comment: ''!

!LibroRegular categoriesForClass!Biblioteca-Core-Modelo
! !

"Binary Globals"!


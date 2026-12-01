function ProductCard(props) {
    return (
        <div className="flex flex-col gap-2 p-4 rounded-xl shadow-md bg-white">
            <img src={props.imagen} className="rounded-lg" />
            <h3 className="font-bold text-lg">{props.nombre}</h3>
            <p className="text-texto-dim text-sm">{props.descripcion}</p>
            <p className="text-verde font-extrabold">{props.precio}</p>
            <button className="bg-transparent text-verde border-2 border-verde py-3 px-6 rounded-xl font-bold hover:bg-green-700 hover:text-white">
                Ver más detalles
            </button>
        </div>);
}

export default ProductCard

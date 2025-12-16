

export default function Card({item,classList,className}) {
    return (
        <div className={`card bg-base-100  shadow-sm ${className}`}>
            <figure>
                <img className="w-full h-[200px] object-contain" src={item.image} alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{item.title}</h2>
                <p className="text-xl font-bold">{item.price}</p>
                <p>{classList}</p>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </div>
    )
}

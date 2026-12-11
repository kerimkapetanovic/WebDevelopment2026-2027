import { useState, useMemo } from "react";

type Product = {
    id: number;
    name: string;
    price: number;
};

const products: Product[] = [
    { id: 1, name: "Laptop", price: 899 },
    { id: 2, name: "Keyboard", price: 49 },
    { id: 3, name: "Mouse", price: 29 },
    { id: 4, name: "Monitor", price: 249 },
    { id: 5, name: "Headphones", price: 79 },
    { id: 6, name: "Webcam", price: 59 },
];

function ProductSearch() {
    const [search, setSearch] = useState("");
    const [showPrices, setShowPrices] = useState(true);

    // Cache the filtered products
    const filteredProducts = useMemo(() => {
        console.log("Filtering products...");

        return products.filter(product =>
            product.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [search]);

    /*console.log("Filtering products...");
    
    const filteredProducts = products.filter(product =>
    
        product.name
            .toLowerCase()
            .includes(search.toLowerCase())
    
    );*/

    console.log("ProductSearch rendered");

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                Product Search
            </h1>

            <input
                type="text"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search products..."
                className="w-full border rounded-lg p-3"
            />

            <button
                onClick={() => setShowPrices(!showPrices)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg my-4 hover:bg-blue-800"
            >
                {showPrices ? "Hide prices" : "Show prices"}
            </button>

            <p className="text-gray-500 mb-4">
                {filteredProducts.length} products found
            </p>

            {filteredProducts.map(product => (
                <div
                    key={product.id}
                    className="flex justify-between border-b border-gray-200 p-4"
                >
                    <h2 className="font-bold">
                        {product.name}
                    </h2>

                    {showPrices && (
                        <p>€{product.price}</p>
                    )}
                </div>
            ))}

            {filteredProducts.length === 0 && (
                <p className="text-gray-500">
                    No products found.
                </p>
            )}
        </div>
    );
}

export default ProductSearch;
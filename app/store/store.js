'use client'; 

import {useState, useEffect} from "react";

export default function Store() {
	const [products, setProducts] = useState([]);
	const [search, setSearch] = useState("");

	const filteredProds = products.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()));

	useEffect(() => {
		fetch("https://fakestoreapi.com/products").then((res) => res.json())
		.then((data) => setProducts(data));
	}, []);

	return (




		<div>

			<input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}/>



			<table>
				<thead>
					<tr>
						<th>Title</th>
						<th>Image</th>
						<th>Price</th>
					</tr>
				</thead>

				<tbody>
					{filteredProds.map((product) => (

						<tr key = {product.id}>

							<td>{product.title}</td>
							<td><img src={product.image} alt={product.title} width = {50} /> </td>
							<td>${product.price}</td>

						</tr>
					))}
				</tbody>
			</table>


		</div>
	);



	}



import { useQuery } from '@tanstack/react-query';
import { Box, Card, CardHeader, CardMedia, Typography } from '@mui/material';

async function fetchProducts() {
  const url = 'https://dummyjson.com/products';
  const res = await fetch(url);
  if (!res.ok) throw new Error('failed to fetch products');
  const data = await res.json();
  return data.products;
}

interface IProduct {
  title?: string;
  price?: number;
  description?: string;
  images: string[];
}

export default function DataListReactQuery() {
  const fetchProductsKey = ['products'];
  const { data: products, isFetching } = useQuery<IProduct[]>({
    queryKey: fetchProductsKey,
    queryFn: fetchProducts
  });
  console.log(products);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 1,
        mx: 2
      }}
    >
      {!isFetching &&
        products &&
        products?.length &&
        products.map((product) => (
          <Card>
            <CardHeader title={product.title} />
            <CardMedia component="img" height="200" image={product.images[0]} />
          </Card>
        ))}

      {isFetching && <Typography>{'... loading'}</Typography>}
    </Box>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Box, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { Product } from '@/types';
import { formatCurrency } from '@/utils/formatCurrency';
import { generateSlug } from '@/utils/generateSlug';

interface ProductCardProps {
  product: Product;
}

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2UwZTBlMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0bzwvdGV4dD48L3N2Zz4=';

export const ProductCard = ({ product }: ProductCardProps): JSX.Element => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState(product.images[0]?.url || PLACEHOLDER_IMAGE);

  const handleImageError = (): void => {
    if (!imageError) {
      setImageError(true);
      setImageSrc(PLACEHOLDER_IMAGE);
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
      onClick={() => {
        const categorySlug = generateSlug(product.category);
        const productSlug = generateSlug(product.title);
        navigate(`/products/${categorySlug}/${productSlug}`);
      }}
    >
      <CardMedia
        component="img"
        sx={{
          height: { xs: 200, sm: 240, md: 280 },
          objectFit: 'cover',
          backgroundColor: 'grey.200',
        }}
        image={imageSrc}
        alt={product.images[0]?.alt || product.title}
        onError={handleImageError}
      />
      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 2.5 } }}>
        <Typography
          gutterBottom
          variant="h6"
          component="h3"
          sx={{
            fontSize: { xs: '1rem', sm: '1.125rem' },
            fontWeight: 600,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {product.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontSize: { xs: '0.875rem', sm: '0.9375rem' },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: { xs: '2.5rem', sm: '2.75rem' },
          }}
        >
          {product.description}
        </Typography>
        <Box
          sx={{
            mt: { xs: 1.5, sm: 2 },
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            color="primary"
            sx={{
              fontSize: { xs: '1.125rem', sm: '1.25rem' },
              fontWeight: 700,
            }}
          >
            {formatCurrency(product.price)}
          </Typography>
          <Chip
            label={product.condition === 'new' ? 'Nuevo' : 'Usado'}
            size="small"
            color={product.condition === 'new' ? 'success' : 'default'}
            sx={{ fontSize: { xs: '0.75rem', sm: '0.8125rem' } }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

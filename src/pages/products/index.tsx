import { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import ProductTable from '../../components/products/ProductTable';
import ProductDetailsModal from '../../modals/productDetails';
import ConfirmDeleteModal from '../../modals/confirmDelete';
import AddProductModal from '../../modals/addProduct';
import Pagination from '../../shared/pagination';
import SearchInput from '../../shared/searchInput';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { deleteProductThunk, fetchProducts } from '../../redux/productsSlice';
import { RequestStatus } from '../../types/Enums/RequestStatus';
import { filterProducts } from '../../utils/services/filterProducts';
import { paginate, getTotalPages } from '../../utils/services/paginate';
import { useTranslation } from '../../utils/services/useTranslation';
import { PRODUCTS_PAGE_SIZE } from '../../utils/pagination';
import type { Product } from '../../types/product';
import { Wrapper, Toolbar, AddButton, SuccessNotice, EmptyMessage } from './Style';

const NOTICE_DURATION_MS = 4000;

const ProductsPage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products.items);
  const status = useAppSelector((state) => state.products.status);

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const [viewedProduct, setViewedProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasDeleteError, setHasDeleteError] = useState(false);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleCreated = () => {
    setQuery('');
    setPage(1);
    setIsAddOpen(false);
    setShowSuccess(true);
  };

  const openDeleteModal = (product: Product) => {
    setHasDeleteError(false);
    setProductToDelete(product);
  };

  const closeDeleteModal = () => {
    if (!isDeleting) setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    setIsDeleting(true);
    setHasDeleteError(false);
    try {
      await dispatch(deleteProductThunk(productToDelete.id)).unwrap();
      setProductToDelete(null);
    } catch {
      setHasDeleteError(true);
    } finally {
      setIsDeleting(false);
    }
  };

  if (status === RequestStatus.Idle || status === RequestStatus.Loading) {
    return <p>{t.common.loading}</p>;
  }
  if (status === RequestStatus.Failed) return <p>{t.common.error}</p>;

  const filteredProducts = filterProducts(products, query);
  const totalPages = getTotalPages(filteredProducts.length, PRODUCTS_PAGE_SIZE);
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = paginate(filteredProducts, currentPage, PRODUCTS_PAGE_SIZE);

  return (
    <Wrapper>
      <Toolbar>
        <SearchInput
          value={query}
          onChange={handleSearchChange}
          placeholder={t.products.searchPlaceholder}
          ariaLabel={t.common.search}
        />
        <AddButton type="button" onClick={() => setIsAddOpen(true)}>
          <LuPlus aria-hidden="true" />
          {t.products.addButton}
        </AddButton>
      </Toolbar>

      {showSuccess && <SuccessNotice role="status">{t.products.form.success}</SuccessNotice>}

      {products.length === 0 ? (
        <EmptyMessage>{t.products.empty}</EmptyMessage>
      ) : filteredProducts.length === 0 ? (
        <EmptyMessage>{t.products.noResults}</EmptyMessage>
      ) : (
        <>
          <ProductTable
            products={visibleProducts}
            onView={setViewedProduct}
            onDelete={openDeleteModal}
          />
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {isAddOpen && (
        <AddProductModal onClose={() => setIsAddOpen(false)} onCreated={handleCreated} />
      )}

      {viewedProduct && (
        <ProductDetailsModal product={viewedProduct} onClose={() => setViewedProduct(null)} />
      )}

      {productToDelete && (
        <ConfirmDeleteModal
          product={productToDelete}
          isDeleting={isDeleting}
          hasError={hasDeleteError}
          onConfirm={handleConfirmDelete}
          onCancel={closeDeleteModal}
        />
      )}
    </Wrapper>
  );
};

export default ProductsPage;